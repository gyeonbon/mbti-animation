-- 나의 성격 탐험기 v1.0 | Supabase SQL Editor에서 신규 프로젝트에 실행하십시오.
-- 개인 기록 전용 테이블: 인증된 익명 사용자도 자기 기록만 읽고 수정할 수 있습니다.
-- 운영 환경에서는 익명 로그인 활성화 + CAPTCHA 및 개인정보 관리정책을 검토하세요.
begin;
create table if not exists public.explorer_attempts (
 id uuid primary key,
 owner_id uuid not null references auth.users(id) on delete cascade,
 participant_name text not null check (char_length(btrim(participant_name)) between 1 and 40),
 organization text not null default '' check (char_length(organization) <= 80),
 test_date date not null,
 completed_at timestamptz not null,
 type text not null check (type ~ '^[EI][SN][TF][JP]$'),
 counts jsonb not null check (jsonb_typeof(counts) = 'object'),
 answers jsonb not null check (jsonb_typeof(answers) = 'array' and jsonb_array_length(answers) = 24),
 tie_choices jsonb not null default '{}'::jsonb check (jsonb_typeof(tie_choices) = 'object'),
 question_version text not null check (char_length(question_version) between 1 and 20),
 created_at timestamptz not null default now()
);
create index if not exists explorer_owner_completed_idx on public.explorer_attempts(owner_id, completed_at desc);
alter table public.explorer_attempts enable row level security;
-- 데이터 API에는 인증된 사용자만 최소 권한을 가집니다. 공개 anon 역할에는 권한을 주지 않습니다.
revoke all on public.explorer_attempts from public, anon, authenticated;
grant select, insert, update, delete on public.explorer_attempts to authenticated;
drop policy if exists explorer_select_own on public.explorer_attempts;
create policy explorer_select_own on public.explorer_attempts for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists explorer_insert_own on public.explorer_attempts;
create policy explorer_insert_own on public.explorer_attempts for insert to authenticated with check ((select auth.uid()) = owner_id);
drop policy if exists explorer_update_own on public.explorer_attempts;
create policy explorer_update_own on public.explorer_attempts for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
drop policy if exists explorer_delete_own on public.explorer_attempts;
create policy explorer_delete_own on public.explorer_attempts for delete to authenticated using ((select auth.uid()) = owner_id);
commit;
-- 저장된 점수는 브라우저에서 계산하는 교육용 기록이며, 서버 검증 결과나 공인 검사 결과가 아닙니다.
-- 운영자용 조회는 별도의 인증/권한 정책 및 개인정보 처리방침 설계 후 구축할 것.
