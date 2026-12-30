import { isJapanese, isKana, isHiragana, isKatakana, isRomaji, isMixed, toKana, toHiragana, toKatakana, toRomaji } from 'wanakana';

// every endpoint of the API and the wanakana function that fulfills it
const operations = {
    '/v1/is/japanese': isJapanese,
    '/v1/is/kana': isKana,
    '/v1/is/hiragana': isHiragana,
    '/v1/is/katakana': isKatakana,
    '/v1/is/romaji': isRomaji,
    '/v1/is/mixed': isMixed,
    '/v1/to/kana': toKana,
    '/v1/to/hiragana': toHiragana,
    '/v1/to/katakana': toKatakana,
    '/v1/to/romaji': toRomaji
};

export const endpoints = Object.keys(operations);

export function convert(endpoint, q) {
    return {a: operations[endpoint](q)};
}
