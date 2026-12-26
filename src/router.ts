import type { RouteRecordRaw } from 'vue-router'

// L'italiano sta alla radice; le altre lingue sotto /en, /fr, /de, /es, /pt (parametro opzionale).
export const routes: RouteRecordRaw[] = [
  {
    path: '/:lang(en|fr|de|es|pt)?',
    children: [
      { path: '', component: () => import('./views/HomeView.vue') },
      { path: 'app', component: () => import('./views/AppsView.vue') },
      { path: 'progetti', component: () => import('./views/ProjectsView.vue') },
      { path: 'esempi', component: () => import('./views/ExamplesView.vue') },
      {
        path: 'esempi/idrovento',
        component: () => import('./views/ExampleViewerView.vue'),
        props: { slug: 'idrovento' },
      },
      { path: 'minitv', component: () => import('./views/AppView.vue'), props: { slug: 'minitv' } },
      ...(__ITALIAN_PLAYLISTS__
        ? [{ path: 'minitv/playlists', component: () => import('./views/MiniTvPlaylistsView.vue') }]
        : []),
      { path: 'minitv/changelog', component: () => import('./views/MiniTvChangelogView.vue') },
      { path: 'minitv/crea-playlist', component: () => import('./views/MiniTvCreatePlaylistView.vue') },
      { path: 'travelbuddy', component: () => import('./views/AppView.vue'), props: { slug: 'travelbuddy' } },
      { path: 'racemap', component: () => import('./views/AppView.vue'), props: { slug: 'racemap' } },
      { path: 'curalink', component: () => import('./views/AppView.vue'), props: { slug: 'curalink' } },
      { path: 'autogarage', component: () => import('./views/AppView.vue'), props: { slug: 'autogarage' } },
      { path: 'eldercare', component: () => import('./views/AppView.vue'), props: { slug: 'eldercare' } },
      { path: 'photonium', component: () => import('./views/AppView.vue'), props: { slug: 'photonium' } },
      { path: 'loom', component: () => import('./views/AppView.vue'), props: { slug: 'loom' } },
      { path: 'stratos', component: () => import('./views/AppView.vue'), props: { slug: 'stratos' } },
      { path: 'spese-immobili', component: () => import('./views/AppView.vue'), props: { slug: 'spese-immobili' } },
    ],
  },
  { path: '/404', component: () => import('./views/NotFoundView.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('./views/NotFoundView.vue') },
]
