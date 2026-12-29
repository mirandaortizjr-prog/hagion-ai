CREATE OR REPLACE FUNCTION public.protect_monetization_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_new jsonb := to_jsonb(NEW);
  v_old jsonb;
  v_col text;
BEGIN
  -- Only end-user API roles are restricted. service_role (webhooks), postgres /
  -- owners and SECURITY DEFINER triggers run as another role and pass through.
  IF current_user NOT IN ('anon', 'authenticated') THEN
    RETURN NEW;
  END IF;

  -- App admins, resolved from public.user_roles (never from user metadata).
  IF auth.uid() IS NOT NULL AND public.has_role(auth.uid(), 'admin'::public.app_role) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    v_old := to_jsonb(OLD);
  END IF;

  FOREACH v_col IN ARRAY TG_ARGV LOOP
    IF TG_OP = 'INSERT' THEN
      -- Defaults for every protected column are false or NULL.
      IF (v_new -> v_col) NOT IN ('null'::jsonb, 'false'::jsonb) THEN
        RAISE EXCEPTION 'Forbidden: % cannot be set on %', v_col, TG_TABLE_NAME
          USING ERRCODE = '42501';
      END IF;
    ELSIF (v_new -> v_col) IS DISTINCT FROM (v_old -> v_col) THEN
      RAISE EXCEPTION 'Forbidden: % cannot be changed on %', v_col, TG_TABLE_NAME
        USING ERRCODE = '42501';
    END IF;
  END LOOP;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.protect_monetization_columns() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER protect_monetization_columns
  BEFORE INSERT OR UPDATE ON public.churches
  FOR EACH ROW EXECUTE FUNCTION public.protect_monetization_columns('verified', 'is_featured', 'featured_until', 'pro_tier', 'banner_url');

CREATE TRIGGER protect_monetization_columns
  BEFORE INSERT OR UPDATE ON public.posts
  FOR EACH ROW EXECUTE FUNCTION public.protect_monetization_columns('is_sponsored', 'sponsor_name', 'sponsor_url', 'sponsored_until');

CREATE TRIGGER protect_monetization_columns
  BEFORE INSERT OR UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.protect_monetization_columns('is_sponsored', 'sponsored_until');

CREATE TRIGGER protect_monetization_columns
  BEFORE INSERT OR UPDATE ON public.teachings
  FOR EACH ROW EXECUTE FUNCTION public.protect_monetization_columns('is_sponsored', 'sponsored_until');