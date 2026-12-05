export type ApiRouteDoc = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  summary: string
  auth?: 'public' | 'user' | 'admin' | 'staff'
}

export type ApiRouteGroup = {
  id: string
  title: string
  routes: ApiRouteDoc[]
}

export const apiRouteGroups: ApiRouteGroup[] = [
  {
    id: 'home',
    title: 'Home & discovery',
    routes: [
      {
        method: 'GET',
        path: '/api/home',
        summary: 'Homepage payload (featured, authors, tags)',
        auth: 'public',
      },
      {
        method: 'GET',
        path: '/api/home/for-you',
        summary: 'Personalized recommendations for authenticated users',
        auth: 'user',
      },
      { method: 'GET', path: '/api/poems/random', summary: 'Random poem', auth: 'public' },
    ],
  },
  {
    id: 'poems',
    title: 'Poems',
    routes: [
      {
        method: 'GET',
        path: '/api/poems',
        summary: 'List poems with filters, pagination, search',
        auth: 'public',
      },
      { method: 'POST', path: '/api/poems', summary: 'Create poem (staff)', auth: 'staff' },
      { method: 'GET', path: '/api/poems/by-ids', summary: 'Poems by IDs', auth: 'public' },
      { method: 'GET', path: '/api/poems/:slug', summary: 'Poem details', auth: 'public' },
      { method: 'PUT', path: '/api/poems/:slug', summary: 'Update poem metadata', auth: 'staff' },
      { method: 'DELETE', path: '/api/poems/:slug', summary: 'Delete poem', auth: 'staff' },
      {
        method: 'GET',
        path: '/api/poems/:slug/insight',
        summary: 'Contextual insight (optional AI)',
        auth: 'public',
      },
      {
        method: 'PUT',
        path: '/api/poems/:slug/content',
        summary: 'Update poem content',
        auth: 'staff',
      },
      {
        method: 'PUT',
        path: '/api/poems/:slug/carousel-font',
        summary: 'Per-poem carousel font settings',
        auth: 'staff',
      },
    ],
  },
  {
    id: 'authors',
    title: 'Authors',
    routes: [
      { method: 'GET', path: '/api/authors', summary: 'List authors', auth: 'public' },
      { method: 'POST', path: '/api/authors', summary: 'Create author', auth: 'staff' },
      { method: 'GET', path: '/api/authors/:slug', summary: 'Author profile', auth: 'public' },
      { method: 'PUT', path: '/api/authors/:slug', summary: 'Update author', auth: 'staff' },
      { method: 'DELETE', path: '/api/authors/:slug', summary: 'Delete author', auth: 'staff' },
      {
        method: 'POST',
        path: '/api/authors/:slug/portrait',
        summary: 'Upload author portrait',
        auth: 'staff',
      },
    ],
  },
  {
    id: 'tags',
    title: 'Tags',
    routes: [
      { method: 'GET', path: '/api/tags', summary: 'List tags', auth: 'public' },
      { method: 'POST', path: '/api/tags', summary: 'Create tag', auth: 'staff' },
    ],
  },
  {
    id: 'auth',
    title: 'Auth (public)',
    routes: [
      {
        method: 'POST',
        path: '/api/auth/login',
        summary: 'Admin login (staff session)',
        auth: 'public',
      },
      { method: 'GET', path: '/api/auth/me', summary: 'Current session profile', auth: 'user' },
      { method: 'POST', path: '/api/auth/logout', summary: 'Logout', auth: 'user' },
      {
        method: 'GET',
        path: '/api/auth/google-config',
        summary: 'Google client ID (runtime)',
        auth: 'public',
      },
      { method: 'GET', path: '/api/auth/google', summary: 'Google OAuth redirect', auth: 'public' },
      {
        method: 'GET',
        path: '/api/auth/google/callback',
        summary: 'Google OAuth callback',
        auth: 'public',
      },
    ],
  },
  {
    id: 'user',
    title: 'User account',
    routes: [
      {
        method: 'POST',
        path: '/api/user/register',
        summary: 'Register with email/password',
        auth: 'public',
      },
      { method: 'POST', path: '/api/user/login', summary: 'User login', auth: 'public' },
      { method: 'POST', path: '/api/user/logout', summary: 'User logout', auth: 'user' },
      { method: 'GET', path: '/api/user/me', summary: 'User profile', auth: 'user' },
      { method: 'PATCH', path: '/api/user/me/profile', summary: 'Update profile', auth: 'user' },
      { method: 'PATCH', path: '/api/user/me/password', summary: 'Change password', auth: 'user' },
      {
        method: 'PATCH',
        path: '/api/user/me/preferences',
        summary: 'Preferences (font, theme, write autosave)',
        auth: 'user',
      },
      { method: 'PATCH', path: '/api/user/me/poet', summary: 'Enable poet profile', auth: 'user' },
      { method: 'DELETE', path: '/api/user/me', summary: 'Delete account', auth: 'user' },
      { method: 'GET', path: '/api/user/favorites', summary: 'User favorites', auth: 'user' },
      {
        method: 'POST',
        path: '/api/user/favorites/:poemId',
        summary: 'Toggle favorite',
        auth: 'user',
      },
      { method: 'GET', path: '/api/user/poems', summary: 'Poems submitted by poet', auth: 'user' },
      { method: 'POST', path: '/api/user/poems', summary: 'Submit a new poem', auth: 'user' },
      {
        method: 'POST',
        path: '/api/user/poems/claim',
        summary: 'Claim an imported poem',
        auth: 'user',
      },
      { method: 'DELETE', path: '/api/user/poems/:slug', summary: 'Delete own poem', auth: 'user' },
      { method: 'GET', path: '/api/user/drafts', summary: 'Write drafts', auth: 'user' },
      { method: 'POST', path: '/api/user/drafts', summary: 'Save draft', auth: 'user' },
      { method: 'GET', path: '/api/user/drafts/:id', summary: 'Read draft', auth: 'user' },
      {
        method: 'GET',
        path: '/api/user/drafts/by-slug/:slug',
        summary: 'Read draft by slug',
        auth: 'user',
      },
      { method: 'PUT', path: '/api/user/drafts/:id', summary: 'Update draft', auth: 'user' },
      {
        method: 'PATCH',
        path: '/api/user/drafts/:id/folder',
        summary: 'Move draft to folder',
        auth: 'user',
      },
      { method: 'DELETE', path: '/api/user/drafts/:id', summary: 'Delete draft', auth: 'user' },
      { method: 'GET', path: '/api/user/write-folders', summary: 'Write folders', auth: 'user' },
      {
        method: 'POST',
        path: '/api/user/write-folders',
        summary: 'Create Write folder',
        auth: 'user',
      },
      {
        method: 'PATCH',
        path: '/api/user/write-folders/:id',
        summary: 'Rename Write folder',
        auth: 'user',
      },
      {
        method: 'DELETE',
        path: '/api/user/write-folders/:id',
        summary: 'Delete Write folder',
        auth: 'user',
      },
      {
        method: 'GET',
        path: '/api/user/insta-posts',
        summary: 'Saved carousel posts',
        auth: 'user',
      },
      {
        method: 'POST',
        path: '/api/user/insta-posts',
        summary: 'Save carousel post',
        auth: 'user',
      },
      { method: 'GET', path: '/api/user/insta-posts/:id', summary: 'Post details', auth: 'user' },
      { method: 'PUT', path: '/api/user/insta-posts/:id', summary: 'Update post', auth: 'user' },
      { method: 'DELETE', path: '/api/user/insta-posts/:id', summary: 'Delete post', auth: 'user' },
    ],
  },
  {
    id: 'write',
    title: 'Write workspace',
    routes: [
      {
        method: 'GET',
        path: '/api/words',
        summary: 'Romanian lexicon search (rhymes, syllables)',
        auth: 'public',
      },
      {
        method: 'GET',
        path: '/api/word-definition',
        summary: 'Word definition (cache + external sources)',
        auth: 'public',
      },
    ],
  },
  {
    id: 'carousel',
    title: 'Carousel',
    routes: [
      {
        method: 'GET',
        path: '/api/carousel/defaults',
        summary: 'Default carousel settings (site)',
        auth: 'public',
      },
      {
        method: 'PUT',
        path: '/api/carousel/defaults',
        summary: 'Update site defaults',
        auth: 'admin',
      },
    ],
  },
  {
    id: 'site',
    title: 'Site settings',
    routes: [
      {
        method: 'GET',
        path: '/api/site/settings',
        summary: 'Public site settings',
        auth: 'public',
      },
      { method: 'PUT', path: '/api/site/settings', summary: 'Update settings', auth: 'admin' },
    ],
  },
  {
    id: 'admin',
    title: 'Admin & import',
    routes: [
      { method: 'GET', path: '/api/admin/users', summary: 'List users', auth: 'admin' },
      {
        method: 'PATCH',
        path: '/api/admin/users/:id/role',
        summary: 'Change user role',
        auth: 'admin',
      },
      { method: 'DELETE', path: '/api/admin/users/:id', summary: 'Delete user', auth: 'admin' },
      {
        method: 'POST',
        path: '/api/admin/enrich-poems',
        summary: 'Enrich poem data (AI)',
        auth: 'admin',
      },
      { method: 'POST', path: '/api/import/poetrydb', summary: 'Import PoetryDB', auth: 'admin' },
      {
        method: 'POST',
        path: '/api/import/romanian',
        summary: 'Import Romanian corpus',
        auth: 'admin',
      },
      { method: 'POST', path: '/api/import/bulk', summary: 'Bulk import CSV/JSON', auth: 'admin' },
    ],
  },
]
