-- moolike知識王決定戦 用（忘年会専用プロジェクトで実行。本番DBでは実行しない）
-- SQL Editor に貼り付け → 全選択（Cmd+A）→ Run

create table if not exists public.quiz_players (
  client_id  text primary key,
  name       text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_answers (
  client_id  text not null,
  name       text not null,
  q          smallint not null check (q between 1 and 20),
  choice     text not null check (choice in ('A','B','C','D')),
  updated_at timestamptz not null default now(),
  primary key (client_id, q)
);

alter table public.quiz_players enable row level security;
alter table public.quiz_answers enable row level security;

-- 1回限りの余興用：誰でも読み書き・削除できる設定
create policy "quiz players all" on public.quiz_players for all to anon using (true) with check (true);
create policy "quiz answers all" on public.quiz_answers for all to anon using (true) with check (true);

grant select, insert, update, delete on public.quiz_players to anon;
grant select, insert, update, delete on public.quiz_answers to anon;
