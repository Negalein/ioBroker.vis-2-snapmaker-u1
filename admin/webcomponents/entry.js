import { SpoolElement } from './spool-element.js';
class Vis2SpoolElement extends SpoolElement {}
if (!customElements.get('snapmaker-u1-vis2-spools')) customElements.define('snapmaker-u1-vis2-spools', Vis2SpoolElement);

