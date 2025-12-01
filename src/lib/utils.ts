/**
 * @fileOverview Utility Functions
 *
 * Common utility functions used throughout the application.
 */

import {type ClassValue, clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with clsx.
 *
 * @param {...ClassValue[]} inputs - The class names to merge.
 * @returns {string} The merged class string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
