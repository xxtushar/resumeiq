-- The AI analysis, job matching and vector search features were removed
-- before launch. Drops the objects that only they used (0001, 0003, 0005).
drop function if exists public.match_resume_chunks(uuid, extensions.vector, integer);
drop table if exists public.resume_chunks;
drop table if exists public.analyses;
drop table if exists public.jobs;
drop table if exists public.ai_usage;
drop extension if exists vector;
