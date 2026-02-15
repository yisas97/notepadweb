# Notes App - Aplicación de Notas con Markdown

Una aplicación web moderna de gestión de notas con soporte completo para Markdown, búsqueda avanzada, categorización por etiquetas y sistema de recordatorios.

## Características Principales

### 📝 Gestión de Notas
- **CRUD completo**: Crear, leer, actualizar y eliminar notas
- **Editor Markdown**: Editor con vista previa en tiempo real
- **Soporte GitHub Flavored Markdown**: Listas, checkboxes, tablas, bloques de código y más
- **Notas destacadas**: Pin de notas importantes para acceso rápido

### 🏷️ Organización
- **Etiquetas (Tags)**: Categoriza tus notas con múltiples etiquetas
- **Búsqueda en tiempo real**: Busca por título, contenido o etiquetas
- **Filtrado avanzado**: Filtra por una o múltiples etiquetas
- **Ordenamiento**: Ordena por fecha de creación, modificación o título

### ⏰ Recordatorios
- **Programación de tareas**: Configura recordatorios con fecha y hora específica
- **Notificaciones del navegador**: Recibe alertas cuando llegue el momento
- **Gestión de estado**: Sistema inteligente que evita notificaciones duplicadas

### 💾 Persistencia
- **Auto-guardado**: Todos los cambios se guardan automáticamente
- **localStorage**: Datos persistentes sin necesidad de backend
- **Sincronización automática**: Los datos se mantienen entre sesiones

### 🎨 Interfaz de Usuario
- **Diseño moderno**: Construido con Tailwind CSS y shadcn/ui
- **Componentes accesibles**: ARIA labels y navegación por teclado
- **Vistas flexibles**: Alterna entre vista de cuadrícula y lista
- **Responsive**: Optimizado para desktop, tablet y móvil
- **Tema claro/oscuro**: Soporte para modo oscuro

## Stack Tecnológico

### Core
- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Build tool rápido y moderno
- **JavaScript** - Sin TypeScript para mayor simplicidad

### Estilos y Componentes
- **Tailwind CSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes pre-construidos y accesibles
- **lucide-react** - Iconografía moderna

### Estado y Datos
- **Zustand** - Gestión de estado global simple y eficiente
- **localStorage** - Persistencia de datos local

### Funcionalidades
- **react-markdown** + **remark-gfm** - Renderizado de Markdown
- **date-fns** - Manejo y formateo de fechas
- **uuid** - Generación de IDs únicos

## Estructura del Proyecto

```
sass-prueba/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes shadcn/ui
│   │   ├── notes/           # Componentes de notas
│   │   ├── search/          # Búsqueda y filtros
│   │   ├── tags/            # Gestión de etiquetas
│   │   └── reminders/       # Sistema de recordatorios
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useDebounce.js
│   │   └── useReminders.js
│   ├── lib/
│   │   └── utils.js         # Utilidades (cn helper)
│   ├── store/
│   │   └── notesStore.js    # Zustand store
│   ├── utils/
│   │   ├── localStorage.js
│   │   ├── dateHelpers.js
│   │   └── searchHelpers.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── components.json          # Configuración shadcn/ui
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Instalación y Uso

### Requisitos
- Node.js 16+ y npm

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

### Uso de la Aplicación

1. **Crear una nota**:
   - Click en "Nueva Nota"
   - Escribe título y contenido en Markdown
   - Agrega etiquetas (opcional)
   - Configura recordatorio (opcional)
   - Click en "Guardar"

2. **Buscar notas**:
   - Usa la barra de búsqueda para filtrar por texto
   - Click en etiquetas para filtrar por categoría
   - Cambia el orden con el selector de ordenamiento

3. **Editar/Eliminar**:
   - Hover sobre una nota para ver acciones
   - Click en editar para modificar
   - Click en eliminar para borrar (con confirmación)
   - Click en pin para destacar la nota

4. **Recordatorios**:
   - En el editor, configura fecha y hora
   - Acepta permisos de notificaciones cuando se soliciten
   - Recibirás una alerta cuando llegue el momento

## Modelo de Datos

```javascript
{
  id: string,              // UUID único
  title: string,           // Título de la nota
  content: string,         // Contenido Markdown
  tags: string[],          // Array de etiquetas
  createdAt: number,       // Timestamp de creación
  updatedAt: number,       // Timestamp de modificación
  reminder: {
    date: number,          // Timestamp del recordatorio
    notified: boolean      // Flag de notificación enviada
  } | null,
  pinned: boolean,         // Nota destacada
  color: string | null     // Color personalizado (futuro)
}
```

## Funcionalidades Implementadas

✅ CRUD completo de notas  
✅ Editor Markdown con preview en tiempo real  
✅ Renderizado GitHub Flavored Markdown  
✅ Sistema de etiquetas  
✅ Búsqueda en tiempo real con debounce  
✅ Filtrado por múltiples etiquetas  
✅ Ordenamiento (fecha, título)  
✅ Vistas grid/list  
✅ Notas destacadas (pinned)  
✅ Recordatorios con notificaciones  
✅ Persistencia en localStorage  
✅ Auto-guardado  
✅ Interfaz responsive  
✅ Componentes accesibles  
✅ Diseño moderno con Tailwind CSS  

## Mejoras Futuras Sugeridas

- [ ] Modo oscuro/claro manual
- [ ] Exportar/importar notas (JSON, Markdown)
- [ ] Sintaxis highlighting en bloques de código
- [ ] Drag & drop para reordenar
- [ ] Papelera de reciclaje (soft delete)
- [ ] Colores personalizados por nota
- [ ] Compartir notas
- [ ] Atajos de teclado
- [ ] Historial de versiones

## Licencia

MIT

## Desarrollado con

- ❤️ y React
- 🎨 Tailwind CSS + shadcn/ui
- ⚡ Vite
- 🗃️ Zustand
