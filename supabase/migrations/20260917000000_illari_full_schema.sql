-- ILLARI Educational Platform - Full Schema Migration
-- Created: 2026-09-17

-- ─── TYPES ────────────────────────────────────────────────────────────────────

DROP TYPE IF EXISTS public.language_code CASCADE;
CREATE TYPE public.language_code AS ENUM ('quechua', 'aimara', 'shipibo');

DROP TYPE IF EXISTS public.level_code CASCADE;
CREATE TYPE public.level_code AS ENUM ('A1', 'A2', 'B1', 'B2');

DROP TYPE IF EXISTS public.vocab_status CASCADE;
CREATE TYPE public.vocab_status AS ENUM ('new', 'learning', 'reviewing', 'mastered');

DROP TYPE IF EXISTS public.skill_type CASCADE;
CREATE TYPE public.skill_type AS ENUM ('vocabulary', 'reading', 'conversation', 'culture', 'comprehension');

-- ─── CORE TABLES ──────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT DEFAULT '',
  current_language public.language_code DEFAULT 'quechua',
  current_level public.level_code DEFAULT 'A1',
  total_xp INTEGER NOT NULL DEFAULT 0,
  streak_days INTEGER NOT NULL DEFAULT 0,
  last_activity_date DATE,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── COURSE STRUCTURE ─────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language public.language_code NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  variety TEXT DEFAULT '',
  region TEXT DEFAULT '',
  linguistic_family TEXT DEFAULT '',
  color_primary TEXT DEFAULT '#C1440E',
  color_secondary TEXT DEFAULT '#3D6B4F',
  emoji TEXT DEFAULT '📚',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  level_code public.level_code NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level_id UUID NOT NULL REFERENCES public.levels(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  emoji TEXT DEFAULT '📖',
  order_index INTEGER NOT NULL DEFAULT 0,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  objective TEXT DEFAULT '',
  cultural_context TEXT DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0,
  xp_reward INTEGER NOT NULL DEFAULT 30,
  lesson_type TEXT DEFAULT 'standard',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── VOCABULARY ───────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language public.language_code NOT NULL,
  word TEXT NOT NULL,
  translation TEXT NOT NULL,
  pronunciation TEXT DEFAULT '',
  category TEXT DEFAULT '',
  example_sentence TEXT DEFAULT '',
  cultural_context TEXT DEFAULT '',
  difficulty INTEGER DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 3),
  emoji TEXT DEFAULT '📝',
  module_id UUID REFERENCES public.modules(id) ON DELETE SET NULL,
  audio_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.user_vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  vocab_id UUID NOT NULL REFERENCES public.vocabulary(id) ON DELETE CASCADE,
  status public.vocab_status DEFAULT 'new',
  correct_count INTEGER DEFAULT 0,
  incorrect_count INTEGER DEFAULT 0,
  last_reviewed_at TIMESTAMPTZ,
  next_review_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  ease_factor DECIMAL(4,2) DEFAULT 2.5,
  interval_days INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── PROGRESS ─────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  score INTEGER DEFAULT 0,
  xp_earned INTEGER DEFAULT 0,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.course_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  current_level_id UUID REFERENCES public.levels(id) ON DELETE SET NULL,
  current_module_id UUID REFERENCES public.modules(id) ON DELETE SET NULL,
  current_lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
  total_xp INTEGER DEFAULT 0,
  lessons_completed INTEGER DEFAULT 0,
  words_learned INTEGER DEFAULT 0,
  words_mastered INTEGER DEFAULT 0,
  games_completed INTEGER DEFAULT 0,
  total_study_minutes INTEGER DEFAULT 0,
  vocabulary_skill INTEGER DEFAULT 0 CHECK (vocabulary_skill BETWEEN 0 AND 100),
  reading_skill INTEGER DEFAULT 0 CHECK (reading_skill BETWEEN 0 AND 100),
  conversation_skill INTEGER DEFAULT 0 CHECK (conversation_skill BETWEEN 0 AND 100),
  culture_skill INTEGER DEFAULT 0 CHECK (culture_skill BETWEEN 0 AND 100),
  comprehension_skill INTEGER DEFAULT 0 CHECK (comprehension_skill BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── GAME SESSIONS ────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  game_type TEXT NOT NULL,
  language public.language_code NOT NULL,
  scenario TEXT DEFAULT '',
  level_code public.level_code DEFAULT 'A1',
  started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMPTZ,
  duration_seconds INTEGER DEFAULT 0,
  score INTEGER DEFAULT 0,
  xp_earned INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  total_answers INTEGER DEFAULT 0,
  accuracy_percent INTEGER DEFAULT 0,
  vocabulary_score INTEGER DEFAULT 0,
  culture_score INTEGER DEFAULT 0,
  comprehension_score INTEGER DEFAULT 0,
  conversation_score INTEGER DEFAULT 0,
  words_encountered TEXT[] DEFAULT ARRAY[]::TEXT[],
  words_new TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  emoji TEXT DEFAULT '🏆',
  xp_reward INTEGER DEFAULT 100,
  condition_type TEXT NOT NULL,
  condition_value INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── DAILY STREAKS ────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.daily_streaks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  xp_earned INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── AI CONVERSATIONS ─────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  scenario TEXT NOT NULL,
  language public.language_code NOT NULL,
  level_code public.level_code DEFAULT 'A1',
  started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMPTZ,
  evaluation JSONB DEFAULT NULL,
  xp_earned INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.ai_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.ai_conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ─── INDEXES ──────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_user_profiles_id ON public.user_profiles(id);
CREATE INDEX IF NOT EXISTS idx_courses_language ON public.courses(language);
CREATE INDEX IF NOT EXISTS idx_levels_course_id ON public.levels(course_id);
CREATE INDEX IF NOT EXISTS idx_modules_level_id ON public.modules(level_id);
CREATE INDEX IF NOT EXISTS idx_lessons_module_id ON public.lessons(module_id);
CREATE INDEX IF NOT EXISTS idx_vocabulary_language ON public.vocabulary(language);
CREATE INDEX IF NOT EXISTS idx_vocabulary_module_id ON public.vocabulary(module_id);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_user_id ON public.user_vocabulary(user_id);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_next_review ON public.user_vocabulary(next_review_at);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_id ON public.lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson_id ON public.lesson_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_course_progress_user_id ON public.course_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_game_sessions_user_id ON public.game_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user_id ON public.user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_streaks_user_date ON public.daily_streaks(user_id, activity_date);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_user_id ON public.ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_messages_conversation_id ON public.ai_messages(conversation_id);

-- Unique indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_vocabulary_unique ON public.user_vocabulary(user_id, vocab_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_lesson_progress_unique ON public.lesson_progress(user_id, lesson_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_course_progress_unique ON public.course_progress(user_id, course_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_achievements_unique ON public.user_achievements(user_id, achievement_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_daily_streaks_unique ON public.daily_streaks(user_id, activity_date);

-- ─── FUNCTIONS ────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- ─── ENABLE RLS ───────────────────────────────────────────────────────────────

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;

-- ─── RLS POLICIES ─────────────────────────────────────────────────────────────

-- user_profiles
DROP POLICY IF EXISTS "users_manage_own_profiles" ON public.user_profiles;
CREATE POLICY "users_manage_own_profiles" ON public.user_profiles
FOR ALL TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

-- courses (public read)
DROP POLICY IF EXISTS "public_read_courses" ON public.courses;
CREATE POLICY "public_read_courses" ON public.courses
FOR SELECT TO public USING (true);

-- levels (public read)
DROP POLICY IF EXISTS "public_read_levels" ON public.levels;
CREATE POLICY "public_read_levels" ON public.levels
FOR SELECT TO public USING (true);

-- modules (public read)
DROP POLICY IF EXISTS "public_read_modules" ON public.modules;
CREATE POLICY "public_read_modules" ON public.modules
FOR SELECT TO public USING (true);

-- lessons (public read)
DROP POLICY IF EXISTS "public_read_lessons" ON public.lessons;
CREATE POLICY "public_read_lessons" ON public.lessons
FOR SELECT TO public USING (true);

-- vocabulary (public read)
DROP POLICY IF EXISTS "public_read_vocabulary" ON public.vocabulary;
CREATE POLICY "public_read_vocabulary" ON public.vocabulary
FOR SELECT TO public USING (true);

-- user_vocabulary
DROP POLICY IF EXISTS "users_manage_own_vocabulary" ON public.user_vocabulary;
CREATE POLICY "users_manage_own_vocabulary" ON public.user_vocabulary
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- lesson_progress
DROP POLICY IF EXISTS "users_manage_own_lesson_progress" ON public.lesson_progress;
CREATE POLICY "users_manage_own_lesson_progress" ON public.lesson_progress
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- course_progress
DROP POLICY IF EXISTS "users_manage_own_course_progress" ON public.course_progress;
CREATE POLICY "users_manage_own_course_progress" ON public.course_progress
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- game_sessions
DROP POLICY IF EXISTS "users_manage_own_game_sessions" ON public.game_sessions;
CREATE POLICY "users_manage_own_game_sessions" ON public.game_sessions
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- achievements (public read)
DROP POLICY IF EXISTS "public_read_achievements" ON public.achievements;
CREATE POLICY "public_read_achievements" ON public.achievements
FOR SELECT TO public USING (true);

-- user_achievements
DROP POLICY IF EXISTS "users_manage_own_achievements" ON public.user_achievements;
CREATE POLICY "users_manage_own_achievements" ON public.user_achievements
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- daily_streaks
DROP POLICY IF EXISTS "users_manage_own_streaks" ON public.daily_streaks;
CREATE POLICY "users_manage_own_streaks" ON public.daily_streaks
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- ai_conversations
DROP POLICY IF EXISTS "users_manage_own_ai_conversations" ON public.ai_conversations;
CREATE POLICY "users_manage_own_ai_conversations" ON public.ai_conversations
FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- ai_messages (via conversation ownership)
DROP POLICY IF EXISTS "users_manage_own_ai_messages" ON public.ai_messages;
CREATE POLICY "users_manage_own_ai_messages" ON public.ai_messages
FOR ALL TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.ai_conversations ac
    WHERE ac.id = conversation_id AND ac.user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.ai_conversations ac
    WHERE ac.id = conversation_id AND ac.user_id = auth.uid()
  )
);

-- ─── TRIGGERS ─────────────────────────────────────────────────────────────────

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_user_vocabulary_updated_at ON public.user_vocabulary;
CREATE TRIGGER update_user_vocabulary_updated_at
  BEFORE UPDATE ON public.user_vocabulary
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_lesson_progress_updated_at ON public.lesson_progress;
CREATE TRIGGER update_lesson_progress_updated_at
  BEFORE UPDATE ON public.lesson_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

DROP TRIGGER IF EXISTS update_course_progress_updated_at ON public.course_progress;
CREATE TRIGGER update_course_progress_updated_at
  BEFORE UPDATE ON public.course_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ─── SEED DATA: ACHIEVEMENTS ──────────────────────────────────────────────────

INSERT INTO public.achievements (id, title, description, emoji, xp_reward, condition_type, condition_value) VALUES
  (gen_random_uuid(), 'Primera Palabra', 'Aprende tu primera palabra', '🌱', 10, 'words_learned', 1),
  (gen_random_uuid(), 'Primera Lección', 'Completa tu primera lección', '📖', 50, 'lessons_completed', 1),
  (gen_random_uuid(), 'Explorador Andino', 'Aprende 10 palabras', '🏔️', 100, 'words_learned', 10),
  (gen_random_uuid(), 'Racha de 7 días', 'Estudia 7 días seguidos', '🔥', 200, 'streak_days', 7),
  (gen_random_uuid(), '100 Palabras', 'Aprende 100 palabras', '💯', 500, 'words_learned', 100),
  (gen_random_uuid(), 'Primer Role-play', 'Completa tu primer role-play con IA', '🤖', 150, 'games_completed', 1),
  (gen_random_uuid(), 'Maestro del Mercado', 'Completa el escenario Mercado Andino', '🛒', 200, 'scenario_completed', 1),
  (gen_random_uuid(), 'Explorador Amazónico', 'Aprende palabras en Shipibo-Konibo', '🌿', 150, 'language_explored', 1),
  (gen_random_uuid(), 'Racha de 30 días', 'Estudia 30 días seguidos', '⚡', 1000, 'streak_days', 30),
  (gen_random_uuid(), 'Trilingüe', 'Aprende palabras en los 3 idiomas', '🌎', 300, 'languages_explored', 3)
ON CONFLICT DO NOTHING;

-- ─── SEED DATA: COURSES ───────────────────────────────────────────────────────

DO $$
DECLARE
  quechua_course_id UUID := gen_random_uuid();
  aimara_course_id UUID := gen_random_uuid();
  shipibo_course_id UUID := gen_random_uuid();
  q_a1_id UUID := gen_random_uuid();
  q_a2_id UUID := gen_random_uuid();
  a_a1_id UUID := gen_random_uuid();
  s_a1_id UUID := gen_random_uuid();
  -- Quechua A1 modules
  q_m1 UUID := gen_random_uuid();
  q_m2 UUID := gen_random_uuid();
  q_m3 UUID := gen_random_uuid();
  q_m4 UUID := gen_random_uuid();
  q_m5 UUID := gen_random_uuid();
  -- Aimara A1 modules
  a_m1 UUID := gen_random_uuid();
  a_m2 UUID := gen_random_uuid();
  a_m3 UUID := gen_random_uuid();
  -- Shipibo A1 modules
  s_m1 UUID := gen_random_uuid();
  s_m2 UUID := gen_random_uuid();
BEGIN
  -- Courses
  INSERT INTO public.courses (id, language, title, description, variety, region, linguistic_family, color_primary, color_secondary, emoji) VALUES
    (quechua_course_id, 'quechua', 'Quechua', 'Aprende el idioma de los Incas', 'Quechua Cusco-Collao', 'Cusco, Puno, Arequipa', 'Quechua', '#C1440E', '#F5A623', '🏔️'),
    (aimara_course_id, 'aimara', 'Aimara', 'La lengua del altiplano andino', 'Aimara Central', 'Puno, Tacna, Moquegua', 'Aimara', '#3D6B4F', '#6DB88A', '🌊'),
    (shipibo_course_id, 'shipibo', 'Shipibo-Konibo', 'La lengua del pueblo del río', 'Shipibo-Konibo del Ucayali', 'Ucayali, Loreto', 'Pano', '#4338CA', '#818CF8', '🌿')
  ON CONFLICT DO NOTHING;

  -- Levels
  INSERT INTO public.levels (id, course_id, level_code, title, description, order_index) VALUES
    (q_a1_id, quechua_course_id, 'A1', 'Nivel Inicial A1', 'Primeras palabras y saludos básicos', 1),
    (q_a2_id, quechua_course_id, 'A2', 'Nivel Básico A2', 'Conversaciones simples del día a día', 2),
    (a_a1_id, aimara_course_id, 'A1', 'Nivel Inicial A1', 'Primeras palabras en aimara', 1),
    (s_a1_id, shipibo_course_id, 'A1', 'Nivel Inicial A1', 'Primeras palabras en shipibo-konibo', 1)
  ON CONFLICT DO NOTHING;

  -- Quechua A1 Modules
  INSERT INTO public.modules (id, level_id, title, description, emoji, order_index, xp_reward) VALUES
    (q_m1, q_a1_id, 'Saludos', 'Expresiones básicas para saludar', '👋', 1, 50),
    (q_m2, q_a1_id, 'Presentarse', 'Cómo presentarte en quechua', '🤝', 2, 50),
    (q_m3, q_a1_id, 'Familia', 'Vocabulario de la familia andina', '👨‍👩‍👧‍👦', 3, 60),
    (q_m4, q_a1_id, 'Números', 'Los números del 1 al 20', '🔢', 4, 50),
    (q_m5, q_a1_id, 'Alimentos', 'Comidas típicas andinas', '🥔', 5, 70)
  ON CONFLICT DO NOTHING;

  -- Aimara A1 Modules
  INSERT INTO public.modules (id, level_id, title, description, emoji, order_index, xp_reward) VALUES
    (a_m1, a_a1_id, 'Saludos', 'Saludos básicos en aimara', '👋', 1, 50),
    (a_m2, a_a1_id, 'Presentarse', 'Presentaciones en aimara', '🤝', 2, 50),
    (a_m3, a_a1_id, 'Naturaleza', 'El lago, la montaña y el cielo', '🏔️', 3, 60)
  ON CONFLICT DO NOTHING;

  -- Shipibo A1 Modules
  INSERT INTO public.modules (id, level_id, title, description, emoji, order_index, xp_reward) VALUES
    (s_m1, s_a1_id, 'Saludos', 'Primeros saludos en shipibo', '👋', 1, 50),
    (s_m2, s_a1_id, 'Naturaleza', 'El río, la selva y la vida', '🌿', 2, 60)
  ON CONFLICT DO NOTHING;

  -- Lessons for Quechua Saludos
  INSERT INTO public.lessons (module_id, title, description, objective, cultural_context, order_index, xp_reward) VALUES
    (q_m1, 'Hola en Quechua', 'Aprende a decir hola', 'Saludar a alguien en quechua', 'Los saludos son fundamentales en la cultura andina. Reflejan respeto y conexión comunitaria.', 1, 30),
    (q_m1, 'Buenos días y buenas tardes', 'Saludos según la hora del día', 'Usar saludos apropiados según el momento', 'El tiempo en la cosmovisión andina está ligado al sol (Inti) y sus ciclos.', 2, 30),
    (q_m1, '¿Cómo estás?', 'Preguntar y responder sobre el estado', 'Mantener una conversación básica de saludo', 'Preguntar por el bienestar del otro es un acto de cuidado comunitario en los Andes.', 3, 40),
    (q_m2, 'Mi nombre es...', 'Presentar tu nombre en quechua', 'Decir tu nombre en quechua', 'El nombre en quechua a veces refleja la naturaleza o las estrellas.', 1, 30),
    (q_m2, '¿De dónde eres?', 'Hablar sobre tu origen', 'Preguntar y responder sobre el lugar de origen', 'La identidad territorial es muy importante en la cultura andina.', 2, 30),
    (q_m3, 'Mamá y papá', 'Palabras para los padres', 'Nombrar a los padres en quechua', 'El ayllu (familia extendida) es la base de la organización social andina.', 1, 30),
    (q_m3, 'Hermanos y hermanas', 'Vocabulario de hermanos', 'Nombrar a los hermanos en quechua', 'En quechua, los términos de parentesco varían según el género del hablante.', 2, 30),
    (q_m4, 'Del 1 al 5', 'Primeros números', 'Contar del 1 al 5 en quechua', 'El sistema numérico quechua es decimal, igual que el español.', 1, 30),
    (q_m4, 'Del 6 al 10', 'Números del 6 al 10', 'Contar del 6 al 10 en quechua', 'Los números quechuas se usan en el mercado y en la vida cotidiana.', 2, 30),
    (q_m5, 'Alimentos básicos', 'Papa, maíz y más', 'Nombrar alimentos andinos básicos', 'Los Andes son la cuna de la papa — más de 3,000 variedades nativas.', 1, 40),
    (q_m5, 'En el mercado', 'Vocabulario del mercado andino', 'Comprar en el mercado usando quechua básico', 'El mercado andino (qhatu) es un espacio de intercambio cultural y económico.', 2, 50)
  ON CONFLICT DO NOTHING;

EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Seed data error: %', SQLERRM;
END $$;
