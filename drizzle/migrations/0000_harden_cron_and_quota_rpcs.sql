-- 1. Private cron config
CREATE TABLE IF NOT EXISTS public.internal_cron_config (
  key text PRIMARY KEY,
  value text NOT NULL
);
REVOKE ALL ON public.internal_cron_config FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.internal_cron_config TO service_role;
ALTER TABLE public.internal_cron_config ENABLE ROW LEVEL SECURITY;

INSERT INTO public.internal_cron_config (key, value)
VALUES ('story_cron_secret', encode(extensions.gen_random_bytes(32), 'hex'))
ON CONFLICT (key) DO NOTHING;

-- 2. Cron jobs send the secret in x-cron-secret
SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'generate-biblical-story-daily'),
  command := $cmd$
  select net.http_post(
    url := 'https://psxkgfwizwpozfeygyza.supabase.co/functions/v1/generate-biblical-story',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzeGtnZndpendwb3pmZXlneXphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NTY1NzUsImV4cCI6MjA3NTUzMjU3NX0.hUzxVgBUT5t10nZKDvRr4x9Y0Ew4iavxm-ucuw7N1wE',
      'x-cron-secret', (SELECT value FROM public.internal_cron_config WHERE key = 'story_cron_secret')
    ),
    body := '{}'::jsonb
  );
  $cmd$
);

SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'generate-daily-martyr-story'),
  command := $cmd$
  select net.http_post(
    url := 'https://psxkgfwizwpozfeygyza.supabase.co/functions/v1/generate-martyr-story',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzeGtnZndpendwb3pmZXlneXphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NTY1NzUsImV4cCI6MjA3NTUzMjU3NX0.hUzxVgBUT5t10nZKDvRr4x9Y0Ew4iavxm-ucuw7N1wE',
      'x-cron-secret', (SELECT value FROM public.internal_cron_config WHERE key = 'story_cron_secret')
    ),
    body := concat('{"time": "', now(), '"}')::jsonb
  ) as request_id;
  $cmd$
);

SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'generate-history-story-daily'),
  command := $cmd$
  select net.http_post(
    url := 'https://psxkgfwizwpozfeygyza.supabase.co/functions/v1/generate-history-story',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzeGtnZndpendwb3pmZXlneXphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NTY1NzUsImV4cCI6MjA3NTUzMjU3NX0.hUzxVgBUT5t10nZKDvRr4x9Y0Ew4iavxm-ucuw7N1wE',
      'x-cron-secret', (SELECT value FROM public.internal_cron_config WHERE key = 'story_cron_secret')
    ),
    body := '{}'::jsonb
  );
  $cmd$
);

-- 3. Quota RPCs: caller guard + grants
CREATE OR REPLACE FUNCTION public.check_and_increment_message_count(p_user_id uuid)
 RETURNS TABLE(allowed boolean, remaining integer, tier text, daily_limit integer)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_count integer;
  v_last_reset timestamptz;
  v_should_reset boolean;
  v_tier text;
  v_limit integer;
BEGIN
  IF auth.uid() IS NOT NULL AND auth.uid() <> p_user_id THEN
    RAISE EXCEPTION 'Forbidden: cannot modify another user quota' USING ERRCODE = '42501';
  END IF;

  v_tier := public.get_user_tier(p_user_id);
  v_limit := CASE v_tier
    WHEN 'pro' THEN 1000
    WHEN 'premium_plus' THEN 300
    WHEN 'premium' THEN 100
    ELSE 5
  END;

  SELECT message_count, last_reset_at INTO v_count, v_last_reset
  FROM public.user_message_usage
  WHERE user_id = p_user_id;

  IF NOT FOUND THEN
    INSERT INTO public.user_message_usage (user_id, message_count, last_reset_at)
    VALUES (p_user_id, 1, now());
    RETURN QUERY SELECT true, v_limit - 1, v_tier, v_limit;
    RETURN;
  END IF;

  v_should_reset := (now() - v_last_reset) > interval '24 hours';

  IF v_should_reset THEN
    UPDATE public.user_message_usage
    SET message_count = 1, last_reset_at = now()
    WHERE user_id = p_user_id;
    RETURN QUERY SELECT true, v_limit - 1, v_tier, v_limit;
    RETURN;
  END IF;

  IF v_count < v_limit THEN
    UPDATE public.user_message_usage
    SET message_count = message_count + 1
    WHERE user_id = p_user_id;
    RETURN QUERY SELECT true, v_limit - (v_count + 1), v_tier, v_limit;
  ELSE
    RETURN QUERY SELECT false, 0, v_tier, v_limit;
  END IF;
END;
$function$;

CREATE OR REPLACE FUNCTION public.check_and_increment_discernment_usage(p_user_id uuid, p_feature text)
 RETURNS TABLE(allowed boolean, remaining integer, monthly_limit integer, tier text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_tier text;
  v_limit integer;
  v_count integer;
  v_period_start timestamptz := date_trunc('month', now());
BEGIN
  IF auth.uid() IS NOT NULL AND auth.uid() <> p_user_id THEN
    RAISE EXCEPTION 'Forbidden: cannot modify another user quota' USING ERRCODE = '42501';
  END IF;

  v_tier := public.get_user_tier(p_user_id);

  v_limit := CASE v_tier
    WHEN 'pro' THEN
      CASE p_feature
        WHEN 'sermon_analysis' THEN 30
        WHEN 'doctrine_analysis' THEN 50
        WHEN 'lyric_analysis' THEN 100
        ELSE 0
      END
    WHEN 'premium_plus' THEN
      CASE p_feature
        WHEN 'sermon_analysis' THEN 5
        WHEN 'doctrine_analysis' THEN 10
        WHEN 'lyric_analysis' THEN 20
        ELSE 0
      END
    ELSE 0
  END;

  IF v_limit = 0 THEN
    RETURN QUERY SELECT false, 0, 0, v_tier;
    RETURN;
  END IF;

  INSERT INTO public.discernment_usage (user_id, feature, period_start, count)
  VALUES (p_user_id, p_feature, v_period_start, 0)
  ON CONFLICT (user_id, feature, period_start) DO NOTHING;

  SELECT count INTO v_count
  FROM public.discernment_usage
  WHERE user_id = p_user_id AND feature = p_feature AND period_start = v_period_start;

  IF v_count >= v_limit THEN
    RETURN QUERY SELECT false, 0, v_limit, v_tier;
    RETURN;
  END IF;

  UPDATE public.discernment_usage
  SET count = count + 1, updated_at = now()
  WHERE user_id = p_user_id AND feature = p_feature AND period_start = v_period_start;

  RETURN QUERY SELECT true, v_limit - (v_count + 1), v_limit, v_tier;
END;
$function$;

CREATE OR REPLACE FUNCTION public.check_and_increment_transcription_minutes(p_user_id uuid, p_minutes integer)
 RETURNS TABLE(allowed boolean, daily_remaining integer, monthly_remaining integer, daily_limit integer, monthly_limit integer, tier text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_tier text;
  v_daily_limit integer;
  v_monthly_limit integer;
  v_daily_used integer := 0;
  v_monthly_used integer := 0;
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_month date := date_trunc('month', now())::date;
BEGIN
  IF auth.uid() IS NOT NULL AND auth.uid() <> p_user_id THEN
    RAISE EXCEPTION 'Forbidden: cannot modify another user quota' USING ERRCODE = '42501';
  END IF;

  v_tier := public.get_user_tier(p_user_id);

  v_daily_limit := CASE v_tier
    WHEN 'pro' THEN 240
    WHEN 'premium_plus' THEN 60
    ELSE 0
  END;
  v_monthly_limit := CASE v_tier
    WHEN 'pro' THEN 2400
    WHEN 'premium_plus' THEN 300
    ELSE 0
  END;

  IF v_daily_limit = 0 THEN
    RETURN QUERY SELECT false, 0, 0, 0, 0, v_tier;
    RETURN;
  END IF;

  SELECT COALESCE(SUM(daily_minutes), 0) INTO v_monthly_used
  FROM public.transcription_usage
  WHERE user_id = p_user_id AND month_bucket = v_month;

  SELECT daily_minutes INTO v_daily_used
  FROM public.transcription_usage
  WHERE user_id = p_user_id AND day_bucket = v_today;

  v_daily_used := COALESCE(v_daily_used, 0);

  IF v_daily_used + p_minutes > v_daily_limit OR v_monthly_used + p_minutes > v_monthly_limit THEN
    RETURN QUERY SELECT false, v_daily_limit - v_daily_used, v_monthly_limit - v_monthly_used, v_daily_limit, v_monthly_limit, v_tier;
    RETURN;
  END IF;

  INSERT INTO public.transcription_usage (user_id, day_bucket, month_bucket, daily_minutes, monthly_minutes)
  VALUES (p_user_id, v_today, v_month, p_minutes, p_minutes)
  ON CONFLICT (user_id, day_bucket) DO UPDATE
  SET daily_minutes = public.transcription_usage.daily_minutes + p_minutes,
      monthly_minutes = public.transcription_usage.monthly_minutes + p_minutes,
      updated_at = now();

  RETURN QUERY SELECT
    true,
    v_daily_limit - (v_daily_used + p_minutes),
    v_monthly_limit - (v_monthly_used + p_minutes),
    v_daily_limit,
    v_monthly_limit,
    v_tier;
END;
$function$;

REVOKE ALL ON FUNCTION public.check_and_increment_message_count(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_and_increment_message_count(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.check_and_increment_discernment_usage(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_and_increment_discernment_usage(uuid, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.check_and_increment_transcription_minutes(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_and_increment_transcription_minutes(uuid, integer) TO authenticated, service_role;