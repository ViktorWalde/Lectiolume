import type { BilingualGuide } from '../guide';
import { BASICS as BASICS_EN } from './en/basics';
import { EXPRESSIONS as EXPRESSIONS_EN } from './en/expressions';
import { CONVERSIONS as CONVERSIONS_EN } from './en/conversions';
import { STATEMENTS as STATEMENTS_EN } from './en/statements';
import { DECLARATIONS as DECLARATIONS_EN } from './en/declarations';
import { INITIALIZATION as INITIALIZATION_EN } from './en/initialization';
import { FUNCTIONS as FUNCTIONS_EN } from './en/functions';
import { CLASSES as CLASSES_EN } from './en/classes';
import { TEMPLATES as TEMPLATES_EN } from './en/templates';
import { EXCEPTIONS as EXCEPTIONS_EN } from './en/exceptions';
import { PREPROCESSOR as PREPROCESSOR_EN } from './en/preprocessor';
import { MISCELLANEOUS as MISCELLANEOUS_EN } from './en/miscellaneous';
import { BASICS as BASICS_PT } from './pt/basics';
import { EXPRESSIONS as EXPRESSIONS_PT } from './pt/expressions';
import { CONVERSIONS as CONVERSIONS_PT } from './pt/conversions';
import { STATEMENTS as STATEMENTS_PT } from './pt/statements';
import { DECLARATIONS as DECLARATIONS_PT } from './pt/declarations';
import { INITIALIZATION as INITIALIZATION_PT } from './pt/initialization';
import { FUNCTIONS as FUNCTIONS_PT } from './pt/functions';
import { CLASSES as CLASSES_PT } from './pt/classes';
import { TEMPLATES as TEMPLATES_PT } from './pt/templates';
import { EXCEPTIONS as EXCEPTIONS_PT } from './pt/exceptions';
import { PREPROCESSOR as PREPROCESSOR_PT } from './pt/preprocessor';
import { MISCELLANEOUS as MISCELLANEOUS_PT } from './pt/miscellaneous';

/**
 * O guia da série da linguagem C++, na ordem da série: um arquivo por volume e idioma, em pt/
 * (a edição padrão, em português com os termos técnicos em inglês) e en/ (a do original).
 */
export const CPP_GUIDES: readonly BilingualGuide[] = [
  { 'pt-BR': BASICS_PT, en: BASICS_EN },
  { 'pt-BR': EXPRESSIONS_PT, en: EXPRESSIONS_EN },
  { 'pt-BR': CONVERSIONS_PT, en: CONVERSIONS_EN },
  { 'pt-BR': STATEMENTS_PT, en: STATEMENTS_EN },
  { 'pt-BR': DECLARATIONS_PT, en: DECLARATIONS_EN },
  { 'pt-BR': INITIALIZATION_PT, en: INITIALIZATION_EN },
  { 'pt-BR': FUNCTIONS_PT, en: FUNCTIONS_EN },
  { 'pt-BR': CLASSES_PT, en: CLASSES_EN },
  { 'pt-BR': TEMPLATES_PT, en: TEMPLATES_EN },
  { 'pt-BR': EXCEPTIONS_PT, en: EXCEPTIONS_EN },
  { 'pt-BR': PREPROCESSOR_PT, en: PREPROCESSOR_EN },
  { 'pt-BR': MISCELLANEOUS_PT, en: MISCELLANEOUS_EN },
];
