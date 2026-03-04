-- Migration 002: Auto-Create Profile on Signup

-- Function to handle the trigger
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, avatar_color, total_score, games_played)
  values (
    new.id,
    COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1), 'player_' || substr(new.id::text, 1, 6)),
    COALESCE(new.raw_user_meta_data->>'avatar_color', '#0ea5e9'),
    0,
    0
  );
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if exists to allow re-running this script
drop trigger if exists on_auth_user_created on auth.users;

-- Trigger to call the function after a new user is inserted
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
