/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mantra } from '../types';

export const INITIAL_MANTRAS: Mantra[] = [
  {
    id: 'om-namah-shivaya',
    name: 'Om Namah Shivaya',
    translation: '“I bow to the inner divinity.”',
    category: 'SHAIVA',
    repetitions: 25400,
  },
  {
    id: 'om-namo-bhagavate',
    name: 'Om Namo Bhagavate Vasudevaya',
    translation: '“I surrender to the Supreme Divine within all.”',
    category: 'VAISHNAVA',
    repetitions: 11200,
  },
  {
    id: 'gayatri-mantra',
    name: 'Gayatri Mantra',
    translation: '“May the divine light illuminate our intellect.”',
    category: 'CUSTOM',
    repetitions: 8600,
  }
];
