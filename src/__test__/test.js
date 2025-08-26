import errorRepository from "../js/ErrorRepository";

test.each(
    [
        [0, 'Unknown error'],
        [1, 'Деление на ноль'],
        [2, 'Сложение апельсинов и котов'],
        [3, 'Недопустимое выражение'],
        [4, 'Функция вернула кота'],
        [5, 'Кот вернул функцию'],
        [6, 'Unknown error']
    ]

)('testing ErrorRepository with code error %d', (code, expected) => {
    const result = errorRepository.translate(code)
    expect(result).toBe(expected)
 })


