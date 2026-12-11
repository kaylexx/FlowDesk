/**
 * FlowDesk enhancement entry (D5, INTERACTION_SPECIFICATION §3). Every module is independent:
 * if one fails, the page keeps its static D2 behaviour for that part (progressive enhancement).
 */
import { safe } from './util';
import { initNav } from './nav';
import { initFaq } from './faq';
import { initForms } from './form';
import { initReveals, initPreviewAndThread, initStatementFill } from './motion';
import { initWalkthrough } from './walkthrough';

safe('nav', initNav);
safe('faq', initFaq);
safe('form', initForms);
safe('s05', initWalkthrough);
safe('reveal', initReveals);
safe('preview', initPreviewAndThread);
safe('s03', initStatementFill);
