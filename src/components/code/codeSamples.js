// kinds: tag | attr | str | p (punctuation) | txt
export const LOGIN_CODE = [
    [['<', 'p'], ['form', 'tag'], [' @submit.prevent', 'attr'], ['=', 'p'], ['"login"', 'str'], ['>', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"email"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"you@example.com"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"password"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"••••••••"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['button', 'tag'], [' type', 'attr'], ['=', 'p'], ['"submit"', 'str'], ['>', 'p']],
    [['    Sign in', 'txt']],
    [['  </', 'p'], ['button', 'tag'], ['>', 'p']],
    [['</', 'p'], ['form', 'tag'], ['>', 'p']],
];

export const REGISTER_CODE = [
    [['<', 'p'], ['form', 'tag'], [' @submit.prevent', 'attr'], ['=', 'p'], ['"register"', 'str'], ['>', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"text"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"Your name"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"email"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"you@example.com"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"password"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"At least 8 characters"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['input', 'tag'], [' type', 'attr'], ['=', 'p'], ['"password"', 'str']],
    [['         placeholder', 'attr'], ['=', 'p'], ['"Repeat your password"', 'str'], [' />', 'p']],
    [['  <', 'p'], ['button', 'tag'], [' type', 'attr'], ['=', 'p'], ['"submit"', 'str'], ['>', 'p']],
    [['    Create account', 'txt']],
    [['  </', 'p'], ['button', 'tag'], ['>', 'p']],
    [['</', 'p'], ['form', 'tag'], ['>', 'p']],
];

export const CURL_CODE = [
    [['curl', 'tag'], [' -X POST', 'attr'], [' /api/id-card-ocr', 'txt'], [' \\', 'p']],
    [['  -H', 'attr'], [' "Authorization: Bearer TOKEN"', 'str'], [' \\', 'p']],
    [['  -F', 'attr'], [' "image=@id-card.jpg"', 'str']],
    [['# 200 OK', 'p']],
    [['{', 'p']],
    [['  "name"', 'attr'], [': ', 'p'], ['"សុខ ដារ៉ា"', 'str'], [',', 'p']],
    [['  "id_number"', 'attr'], [': ', 'p'], ['"010123456"', 'str'], [',', 'p']],
    [['  "confidence"', 'attr'], [': ', 'p'], ['0.98', 'tag']],
    [['}', 'p']],
];