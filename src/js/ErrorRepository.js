class ErrorRepository {

    constructor() {
        this.errors = new Map();
    }

    translate(code) {
        if(!this.errors.has(code)) {
            return 'Unknown error';
        }

        return this.errors.get(code)
    }

}

const errorRepository = new ErrorRepository()

errorRepository.errors = new Map([
    [1, 'Деление на ноль'],
    [2, 'Сложение апельсинов и котов'],
    [3, 'Недопустимое выражение'],
    [4, 'Функция вернула кота'],
    [5, 'Кот вернул функцию']
])

export default errorRepository







