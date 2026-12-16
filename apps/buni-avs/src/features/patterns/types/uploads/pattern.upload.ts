import { PatternSymbol } from '@buni-design/patterns';

export const MAX_PATTERN_UPLOAD_SIZE_BYTES = 2 * 1024 * 1024;

export interface UploadablePatternSymbol
  extends PatternSymbol {
  image?: File;
}
