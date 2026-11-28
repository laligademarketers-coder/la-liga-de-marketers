// The laliga theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in laliga.settings.json and the generated laliga.settings.ts;
// change them with `astryx experimental theme editor set laliga ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {laligaSettings} from './laliga.settings';

export const laligaTheme = defineTheme({
  extends: laligaSettings,
  name: 'laliga',
});
