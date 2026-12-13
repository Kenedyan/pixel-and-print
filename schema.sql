-- Crear tabla de proyectos
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Crear tabla de comentarios
CREATE TABLE IF NOT EXISTS public.comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Políticas de Seguridad (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Políticas para projects:
-- Todo el mundo puede leer los proyectos
CREATE POLICY "Public profiles are viewable by everyone." 
ON public.projects FOR SELECT USING (true);

-- Solo usuarios autenticados (Admin) pueden insertar o modificar proyectos
CREATE POLICY "Users can insert their own profile." 
ON public.projects FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update own profile." 
ON public.projects FOR UPDATE USING (auth.role() = 'authenticated');

-- Políticas para comments:
-- Todo el mundo puede leer y crear comentarios (anónimos)
CREATE POLICY "Public comments are viewable by everyone." 
ON public.comments FOR SELECT USING (true);

CREATE POLICY "Public comments can be inserted by everyone." 
ON public.comments FOR INSERT WITH CHECK (true);

-- Permitir a cualquiera actualizar los likes de los proyectos (anónimos)
CREATE POLICY "Public likes can be updated by everyone." 
ON public.projects FOR UPDATE USING (true);

-- Activar Realtime para comentarios y proyectos (likes)
alter publication supabase_realtime add table public.comments;
alter publication supabase_realtime add table public.projects;
