-- Read-only daily AI message limit for a user. Single source for enforcement and display.
CREATE OR REPLACE FUNCTION public.get_daily_message_limit(p_user_id uuid)
 RETURNS integer
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL AND auth.uid() <> p_user_id THEN
    RAISE EXCEPTION 'Forbidden: cannot read another user quota' USING ERRCODE = '42501';
  END IF;

  -- Google Play review demo account, identified by its immutable auth user id only.
  IF p_user_id = 'e93f4b2a-ea6b-4a55-bf6d-715f8516c561'::uuid THEN
    RETURN 10;
  END IF;

  RETURN CASE public.get_user_tier(p_user_id)
    WHEN 'pro' THEN 100
    WHEN 'premium_plus' THEN 40
    WHEN 'premium' THEN 25
    ELSE 5
  END;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_daily_message_limit(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_daily_message_limit(uuid) TO authenticated, service_role;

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
  v_limit := public.get_daily_message_limit(p_user_id);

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