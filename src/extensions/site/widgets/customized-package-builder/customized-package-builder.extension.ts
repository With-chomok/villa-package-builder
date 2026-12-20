import { extensions } from '@wix/astro/builders'

export default extensions.customElement({
  id: 'bd66dabc-b9e6-443a-a270-720d5c2c9aa6',
  name: 'Customized Package Builder',
  width: {
    defaultWidth: 450,
    allowStretch: true
  },
  height: {
    defaultHeight: 250
  },
  installation: {
    autoAdd: true
  },
  presets: [
    {
      id: '599dce6e-f46a-4a6b-8088-bb9ac6efed15',
      name: 'default',
      thumbnailUrl: '{{BASE_URL}}/customized-package-builder-thumbnail.png',
    },
  ],
  
  tagName: 'customized-package-builder',
  element: './extensions/site/widgets/customized-package-builder/customized-package-builder.tsx',
  settings: './extensions/site/widgets/customized-package-builder/customized-package-builder.panel.tsx',
});
