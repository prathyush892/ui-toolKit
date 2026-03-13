export const categories = [
  { id: 'buttons',     label: 'Buttons',      icon: '⬡', count: 8  },
  { id: 'forms',       label: 'Forms',        icon: '◫', count: 6  },
  { id: 'modals',      label: 'Modals',       icon: '◻', count: 4  },
  { id: 'tables',      label: 'Tables',       icon: '⊟', count: 3  },
  { id: 'charts',      label: 'Charts',       icon: '◈', count: 5  },
  { id: 'feedback',    label: 'Feedback',     icon: '◉', count: 5  },
  { id: 'datadisplay', label: 'Data Display', icon: '▣', count: 6  },
  { id: 'navigation',  label: 'Navigation',   icon: '◎', count: 4  },
];

export const components = [
  // BUTTONS
  { id: 'btn-primary',   category: 'buttons',     label: 'Primary Button',    tags: ['button','click','action'] },
  { id: 'btn-variants',  category: 'buttons',     label: 'Button Variants',   tags: ['button','ghost','outline','secondary'] },
  { id: 'btn-sizes',     category: 'buttons',     label: 'Button Sizes',      tags: ['button','size','small','large'] },
  { id: 'btn-icon',      category: 'buttons',     label: 'Icon Buttons',      tags: ['button','icon','svg'] },
  { id: 'btn-loading',   category: 'buttons',     label: 'Loading Button',    tags: ['button','loading','spinner','async'] },
  { id: 'btn-group',     category: 'buttons',     label: 'Button Group',      tags: ['button','group','segmented'] },
  { id: 'btn-toggle',    category: 'buttons',     label: 'Toggle Button',     tags: ['button','toggle','state'] },
  { id: 'btn-fab',       category: 'buttons',     label: 'FAB Button',        tags: ['button','fab','floating'] },

  // FORMS
  { id: 'form-inputs',   category: 'forms',       label: 'Text Inputs',       tags: ['form','input','text','validation'] },
  { id: 'form-select',   category: 'forms',       label: 'Select & Dropdown', tags: ['form','select','dropdown','options'] },
  { id: 'form-checkbox', category: 'forms',       label: 'Checkbox & Radio',  tags: ['form','checkbox','radio','choice'] },
  { id: 'form-switch',   category: 'forms',       label: 'Toggle Switch',     tags: ['form','switch','toggle','boolean'] },
  { id: 'form-search',   category: 'forms',       label: 'Search Input',      tags: ['form','search','filter','query'] },
  { id: 'form-complete', category: 'forms',       label: 'Full Login Form',   tags: ['form','login','validation','submit'] },

  // MODALS
  { id: 'modal-basic',   category: 'modals',      label: 'Basic Modal',       tags: ['modal','dialog','overlay','popup'] },
  { id: 'modal-confirm', category: 'modals',      label: 'Confirm Dialog',    tags: ['modal','confirm','alert','danger'] },
  { id: 'modal-drawer',  category: 'modals',      label: 'Drawer / Sheet',    tags: ['modal','drawer','sheet','slide'] },
  { id: 'modal-toast',   category: 'modals',      label: 'Toast Notifications', tags: ['toast','notification','alert','feedback'] },

  // TABLES
  { id: 'table-full',    category: 'tables',      label: 'Data Table',        tags: ['table','data','rows','columns','sort'] },
  { id: 'table-sort',    category: 'tables',      label: 'Sortable Table',    tags: ['table','sort','order'] },
  { id: 'table-select',  category: 'tables',      label: 'Selectable Rows',   tags: ['table','select','checkbox','bulk'] },

  // CHARTS
  { id: 'chart-line',    category: 'charts',      label: 'Line Chart',        tags: ['chart','line','graph','data'] },
  { id: 'chart-bar',     category: 'charts',      label: 'Bar Chart',         tags: ['chart','bar','column','graph'] },
  { id: 'chart-area',    category: 'charts',      label: 'Area Chart',        tags: ['chart','area','gradient','graph'] },
  { id: 'chart-pie',     category: 'charts',      label: 'Pie / Donut',       tags: ['chart','pie','donut','percentage'] },
  { id: 'chart-radial',  category: 'charts',      label: 'Radial Bar',        tags: ['chart','radial','progress','gauge'] },

  // FEEDBACK
  { id: 'fb-alerts',     category: 'feedback',    label: 'Alert Banners',     tags: ['alert','warning','error','success','info'] },
  { id: 'fb-progress',   category: 'feedback',    label: 'Progress Bars',     tags: ['progress','loading','bar','percent'] },
  { id: 'fb-skeleton',   category: 'feedback',    label: 'Skeleton Loaders',  tags: ['skeleton','loading','placeholder'] },
  { id: 'fb-spinner',    category: 'feedback',    label: 'Spinners',          tags: ['spinner','loading','async'] },
  { id: 'fb-empty',      category: 'feedback',    label: 'Empty States',      tags: ['empty','state','placeholder','no-data'] },

  // DATA DISPLAY
  { id: 'dd-card',       category: 'datadisplay', label: 'Stat Cards',        tags: ['card','stat','metric','kpi'] },
  { id: 'dd-badge',      category: 'datadisplay', label: 'Badges & Tags',     tags: ['badge','tag','label','chip'] },
  { id: 'dd-avatar',     category: 'datadisplay', label: 'Avatar',            tags: ['avatar','user','profile','image'] },
  { id: 'dd-tooltip',    category: 'datadisplay', label: 'Tooltip',           tags: ['tooltip','hover','info','popover'] },
  { id: 'dd-accordion',  category: 'datadisplay', label: 'Accordion',         tags: ['accordion','collapse','expand','faq'] },
  { id: 'dd-timeline',   category: 'datadisplay', label: 'Timeline',          tags: ['timeline','steps','history','events'] },

  // NAVIGATION
  { id: 'nav-tabs',      category: 'navigation',  label: 'Tabs',              tags: ['tabs','navigation','switch','panel'] },
  { id: 'nav-breadcrumb',category: 'navigation',  label: 'Breadcrumb',        tags: ['breadcrumb','path','navigation'] },
  { id: 'nav-pagination',category: 'navigation',  label: 'Pagination',        tags: ['pagination','pages','next','prev'] },
  { id: 'nav-steps',     category: 'navigation',  label: 'Stepper',           tags: ['stepper','steps','wizard','progress'] },
];
