const STORAGE = "duopython_full_v4";
let state = JSON.parse(localStorage.getItem(STORAGE)) || {
  level: 1,
  lives: 5,
  points: 0
};
let pyodideReady = false;

const levelsEl = document.getElementById("levels");
const titleEl = document.getElementById("lesson-title");
const theoryEl = document.getElementById("lesson-theory");
const editor = document.getElementById("editor");
const output = document.getElementById("output");
const runBtn = document.getElementById("run");
const dragArea = document.getElementById("drag-area");
const livesEl = document.getElementById("lives");
const pointsEl = document.getElementById("points");
const progressBar = document.getElementById("progress-bar");

const execBtn = document.getElementById("exec");
const checkBtn = document.getElementById("check");


execBtn.onclick = async () => {
  const result = await runPython(editor.value);
  output.textContent = result.replace("__OK__", "").trim();
};


function updateUI() {
  livesEl.textContent = "❤️ " + state.lives;
  pointsEl.textContent = "⭐ " + state.points;
  progressBar.style.width = ((state.level - 1) / LESSONS.length) * 100 + "%";
}


let pyodide;
window.duoInput = () => prompt("Введите значение") ?? "";

async function initPy() {
  pyodide = await loadPyodide();
  pyodideReady = true;
}
initPy();


async function runPython(code, tests = "") {
  const wrapped = `
import sys, io
from js import duoInput

def input(prompt=""):
    return duoInput()

buf = io.StringIO()
_stdout = sys.stdout
sys.stdout = buf

try:
    exec(${JSON.stringify(code)})
    ${tests}
    print("__OK__")
except Exception as e:
    print(type(e).__name__ + ":", e)

sys.stdout = _stdout
buf.getvalue()
`;
  return await pyodide.runPythonAsync(wrapped);
}


const LESSONS = [
  {
    title: "1. Вывод данных, команда print",
    theory: `
      <div class="theory">
        <h3>Для вывода данных на экран используется команда print().</h3>
        <p>Внутри круглых скобок пишем, что хотим вывести на экран. Если это текст, то обязательно указываем его внутри кавычек. Кавычки могут быть одинарными (') или двойными ("). До и после текста мы ставим только одинаковые кавычки.</p>
        <p>Приведённый ниже код:</p>
        <pre style="background-color: #1e293b; padding: 10px;">print("Hello, Python!")</pre>
        <p>выводит:</p>
        <pre style="background-color: #1e293b; padding: 10px;">Hello, Python!</pre>
        <p>То, что мы пишем в круглых скобках у команды print(), называется аргументами команды.</p>
        <p><strong>Аргументы</strong> – это конкретные значения, которые вы передаете функции при ее вызове.</p>
        <p>Команда print() позволяет указывать несколько аргументов, в таком случае их надо отделять запятыми.</p>
        <p>Приведённый ниже код:</p>
        <pre style="background-color: #1e293b; padding: 10px;">print('Мне', 'очень', 'нравится', 'учить', 'Python!')</pre>
        <p>выводит:</p>
        <pre style="background-color: #1e293b; padding: 10px;">Мне очень нравится учить Python!</pre>
        <h3>Задание</h3>
        <p>Напишите программу, которая выводит на экран следующий текст::</p>
        <pre style="background-color: #1e293b; padding: 10px;">Здравствуй, мир!</pre>
      </div>
    `,
tests: `assert True`
},
  {
    title: "🧩",
    theory: `
      <div class="theory">
        <p>Собери код, который выведет <b>Hello</b>.</p>
      </div>
    `,
    drag: ["'Hello'",")", "print", "("],
    solution: "print('Hello')",
    tests: `assert True`
  },
  {
  title: "2. Ввод данных, команда input()",
  theory: `
    <div class="theory">
      <h3>Ввод данных, функция input()</h3>
      <p>
        Очень часто программе нужно получать данные не заранее, а <b>от пользователя</b>.
        Для этого в Python используется функция <strong>input()</strong>.
      </p>
      <p>
        Функция <strong>input()</strong> останавливает выполнение программы и ожидает,
        пока пользователь введёт данные с клавиатуры и нажмёт клавишу Enter.
      </p>
      <h4>Простейший пример</h4>
      <p>Приведённый ниже код:</p>
      <pre style="background-color: #1e293b; padding: 10px;">
name = input() 
print(name)</pre>

      <p>
        Сначала программа ждёт ввод пользователя, затем выводит введённый текст на экран.
      </p>

      <h4>Сообщение для пользователя</h4>
      <p>
        В функцию <strong>input()</strong> можно передать аргумент — текст подсказки,
        который будет показан пользователю.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
name = input("Введите ваше имя: ")
print("Привет,", name)</pre>

      <p>
        В этом примере программа сначала выводит сообщение <i>Введите ваше имя:</i>,
        затем ожидает ввод и приветствует пользователя.
      </p>

      <h4>Тип данных, возвращаемый input()</h4>
      <p>
        Важно помнить: функция <strong>input()</strong> <b>всегда возвращает строку</b>,
        даже если пользователь ввёл число.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
age = input("Введите ваш возраст: ")
print(age)</pre>

      <p>
        Если пользователь введёт число <code>10</code>, программа всё равно получит строку
        <code>"10"</code>.
      </p>

      <h4>Использование нескольких input()</h4>
      <p>
        В одной программе можно использовать несколько функций <strong>input()</strong>.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
city = input("Город: ")
country = input("Страна: ")
print("Вы живёте в", city, "(", country, ")")</pre>

      <h3>Задание</h3>
      <p>
        Напишите программу, которая:
      </p>
      <ul>
        <li>спрашивает имя пользователя</li>
        <li>выводит сообщение: <b>Привет, имя!</b></li>
      </ul>

      <p>Пример работы программы:</p>

      <pre style="background-color: #1e293b; padding: 10px;">
Введите имя: Анна
Привет, Анна!</pre>
    </div>
  `,
  tests: `assert True`
}
,
  {
    title: "🧩",
    theory: `
      <div class="theory">
        <p>Код должен спросить имя и вывести его.</p>
      </div>
    `,
    drag: ["=","print(name)","name",  "input()"],
    solution: "name=input()\nprint(name)",
    tests: `assert True`
  },
 {
  title: "3. Переменные и базовые типы данных",
  theory: `
    <div class="theory">
      <h3>Переменные в Python</h3>

      <p>
        Очень часто в программе нужно <b>сохранять данные</b>, чтобы использовать их позже.
        Для этого в Python существуют <strong>переменные</strong>.
      </p>

      <p>
        Переменная — это имя, под которым хранится некоторое значение.
        Создать переменную в Python очень просто — достаточно написать:
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
x = 5</pre>

      <p>
        В этом примере мы создали переменную <code>x</code> и сохранили в ней число <code>5</code>.
      </p>

      <h3>Имена переменных</h3>

      <p>Имя переменной должно:</p>
      <ul>
        <li>начинаться с буквы или символа <code>_</code></li>
        <li>содержать только буквы, цифры и <code>_</code></li>
        <li>не содержать пробелов</li>
      </ul>

      <pre style="background-color: #1e293b; padding: 10px;">
age = 10
user_name = "Анна"
_count = 3</pre>

      <p>
        Имена переменных чувствительны к регистру:
        <code>age</code> и <code>Age</code> — разные переменные.
      </p>

      <h3>Типы данных</h3>

      <p>
        Каждое значение в Python имеет свой <b>тип данных</b>.
        Рассмотрим основные типы, которые используются чаще всего.
      </p>

      <h4>Целые числа — int</h4>

      <p>
        Тип <strong>int</strong> используется для хранения целых чисел:
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
a = 10
b = -5
c = 0</pre>

      <h4>Вещественные числа — float</h4>

      <p>
        Тип <strong>float</strong> используется для чисел с дробной частью.
        В Python дробная часть отделяется точкой.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
price = 19.99
pi = 3.14
temperature = -2.5</pre>

      <h4>Строки — str</h4>

      <p>
        Тип <strong>str</strong> используется для хранения текста.
        Строки записываются в одинарных или двойных кавычках.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
name = "Python"
city = 'Москва'
message = "Привет!"</pre>

      <p>
        Даже если строка содержит числа, её тип всё равно <code>str</code>.
      </p>

      <h4>Логический тип — bool</h4>

      <p>
        Тип <strong>bool</strong> может принимать только два значения:
        <code>True</code> (истина) или <code>False</code> (ложь).
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
is_student = True
has_access = False</pre>

      <p>
        Логический тип часто используется в условиях и проверках.
      </p>

      <h3>Определение типа данных</h3>

      <p>
        Чтобы узнать тип значения, можно использовать функцию <strong>type()</strong>.
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
x = 10
print(type(x))

name = "Анна"
print(type(name))</pre>

      <h3>Изменение значений переменных</h3>

      <p>
        Значение переменной можно изменять в любой момент:
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
x = 5
x = 10
print(x)</pre>

      <p>
        В результате будет выведено число <code>10</code>.
      </p>

      <h3>Задание</h3>

      <p>
        Создайте переменные:
      </p>
      <ul>
        <li><code>name</code> — строка с вашим именем</li>
        <li><code>age</code> — целое число</li>
        <li><code>height</code> — число с дробной частью</li>
      </ul>

      <p>
        Затем выведите их на экран с помощью команды <strong>print()</strong>.
      </p>
    </div>
  `,
  tests: `assert True`
}
,
  {
  title: "🧩",
  theory: `
    <div class="theory">
      <h3>Собери код</h3>
      <p>
        Создай две переменные:
      </p>
      <ul>
        <li><code>a</code> — целое число <b>5</b></li>
        <li><code>b</code> — число с дробной частью <b>2.5</b></li>
      </ul>
      <p>
        Затем создай переменную <code>c</code>, в которой будет храниться их сумма,
        и выведи значение <code>c</code> на экран.
      </p>
    </div>
  `,
  drag: [
    "a", "=", "5",
    "b", "=", "2.5",
    "c", "=", "a", "+", "b",
    "print(c)"
  ],
  tests: `assert True`
}
,
  {
  title: "4. Арифметические операции и операторы сравнения",
  theory: `
    <div class="theory">
      <h3>Арифметические операции</h3>

      <p>
        В Python можно выполнять различные математические операции с числами.
        Основные арифметические операции:
      </p>

      <ul>
        <li><strong>Сложение:</strong> <code>+</code></li>
        <li><strong>Вычитание:</strong> <code>-</code></li>
        <li><strong>Умножение:</strong> <code>*</code></li>
        <li><strong>Деление:</strong> <code>/</code> — результат всегда <code>float</code></li>
        <li><strong>Целочисленное деление:</strong> <code>//</code> — результат без остатка</li>
        <li><strong>Остаток от деления:</strong> <code>%</code></li>
        <li><strong>Возведение в степень:</strong> <code>**</code></li>
      </ul>

      <pre style="background-color: #1e293b; padding: 10px;">
a = 10
b = 3

print(a + b)   # 13
print(a - b)   # 7
print(a * b)   # 30
print(a / b)   # 3.3333333333333335
print(a // b)  # 3
print(a % b)   # 1
print(a ** b)  # 1000</pre>

      <h3>Приоритет операций</h3>

      <p>
        В Python операции выполняются в определённом порядке:
      </p>
      <ol>
        <li>Скобки <code>()</code></li>
        <li>Возведение в степень <code>**</code></li>
        <li>Умножение <code>*</code>, деление <code>/</code>, целочисленное деление <code>//</code>, остаток <code>%</code></li>
        <li>Сложение <code>+</code> и вычитание <code>-</code></li>
      </ol>

      <pre style="background-color: #1e293b; padding: 10px;">
result = 2 + 3 * 4
print(result)  # 14, а не 20

result = (2 + 3) * 4
print(result)  # 20</pre>

      <h3>Операторы сравнения</h3>

      <p>
        Операторы сравнения позволяют проверять отношения между значениями. Они возвращают <code>True</code> или <code>False</code>.
      </p>

      <ul>
        <li><code>==</code> — равно</li>
        <li><code>!=</code> — не равно</li>
        <li><code>&lt;</code> — меньше</li>
        <li><code>&lt;=</code> — меньше или равно</li>
        <li><code>&gt;</code> — больше</li>
        <li><code>&gt;=</code> — больше или равно</li>
      </ul>

      <pre style="background-color: #1e293b; padding: 10px;">
x = 10
y = 5

print(x == y)  # False
print(x != y)  # True
print(x > y)   # True
print(x < y)   # False
print(x >= 10) # True
print(y <= 5)  # True</pre>

      <h3>Комбинирование арифметики и сравнения</h3>

      <p>
        Арифметические операции можно использовать внутри условий:
      </p>

      <pre style="background-color: #1e293b; padding: 10px;">
a = 7
b = 2

print(a + b > 8)  # True, потому что 7 + 2 = 9 &gt; 8
print(a - b == 5) # True, потому что 7 - 2 = 5</pre>

      <h3>Задание</h3>

      <p>
        1. Создайте переменные <code>a</code> и <code>b</code> и присвойте им любые числа.
      </p>
      <p>
        2. Вычислите и выведите:
      </p>
      <ul>
        <li>Сумму, разность, произведение, частное, целочисленное деление и остаток</li>
        <li>Результат возведения <code>a</code> в степень <code>b</code></li>
      </ul>
      <p>
        3. Проверьте с помощью операторов сравнения, какое число больше, меньше или равно другому, и выведите результат.
      </p>
    </div>
  `,
  tests: `assert True`
}
,
  {
  title: "🧩",
  theory: `
    <div class="theory">
      <h3>Собери выражение</h3>
      <p>Создай программу, которая вычислит <strong>7 + 3 * 2</strong> и выведет результат на экран.</p>
    </div>
  `,
  drag: ["print", "(", "7+3*2", ")"],
  solution: "print(7+3*2)",
  tests: `assert True`
},
 {
  title: "5. Логические операторы (and, or, not)",
  theory: `
    <div class="theory">
      <h3>Логические операторы используются для объединения или изменения условий.</h3>
      
      <h4>Оператор and (логическое И)</h4>
      <p>Возвращает True только если <strong>оба</strong> условия истинны. Если хотя бы одно условие ложно, возвращает False.</p>
      <p>Пример:</p>
      <pre style="background-color: #1e293b; padding: 10px;">x = 5
print(x > 0 and x < 10)  # True, так как 5 больше 0 И меньше 10
print(x > 0 and x > 10)  # False, так как 5 НЕ больше 10</pre>
      <p>выводит:</p>
      <pre style="background-color: #1e293b; padding: 10px;">True
False</pre>

      <h4>Оператор or (логическое ИЛИ)</h4>
      <p>Возвращает True если <strong>хотя бы одно</strong> из условий истинно. Возвращает False только если оба условия ложны.</p>
      <p>Пример:</p>
      <pre style="background-color: #1e293b; padding: 10px;">x = 5
print(x < 0 or x > 3)    # True, так как 5 больше 3 (хотя 5 не меньше 0)
print(x < 0 or x > 10)   # False, так как 5 НЕ меньше 0 И НЕ больше 10</pre>
      <p>выводит:</p>
      <pre style="background-color: #1e293b; padding: 10px;">True
False</pre>

      <h4>Оператор not (логическое НЕ)</h4>
      <p>Инвертирует значение: делает True → False, а False → True.</p>
      <p>Пример:</p>
      <pre style="background-color: #1e293b; padding: 10px;">x = 5
print(not x > 0)     # False, так как x > 0 это True, а not True = False
print(not x > 10)    # True, так как x > 10 это False, а not False = True</pre>
      <p>выводит:</p>
      <pre style="background-color: #1e293b; padding: 10px;">False
True</pre>

      <h4>Комбинирование операторов</h4>
      <p>Логические операторы можно комбинировать для создания сложных условий:</p>
      <pre style="background-color: #1e293b; padding: 10px;">age = 25
is_student = True
print(age > 18 and not is_student)  # False, так как is_student = True</pre>

      <h3>Задание</h3>
      <p>Напишите программу, которая проверяет, подходит ли число для условий:</p>
      <ul>
        <li>Число должно быть больше 10</li>
        <li>Число должно быть четным</li>
      </ul>
      <p>Используйте переменную <code>number = 14</code> и логический оператор <code>and</code>.</p>
    </div>
  `,
  tests: `assert True`
},
{
  title: "🧩",
  theory: `
    <div class="theory">
      <p>Собери логическое выражение, которое проверяет:</p>
      <p><b>Число больше 5 И число меньше 10</b></p>
      <p>Используй переменную: <code>x = 7</code></p>
    </div>
  `,
  drag: ["x", ">", "5", "and", "x", "<", "10"],
  solution: "x > 5 and x < 10",
  tests: `assert True`
},
{
  title: "6. Работа с числами (целые, вещественные, округление)",
  theory: `
    <div class="theory">
      <h3>В Python есть два основных типа чисел: целые и вещественные.</h3>
      
      <h4>Целые числа (int)</h4>
      <p>Целые числа - это числа без дробной части. Они могут быть положительными, отрицательными или нулем.</p>
      <p>Примеры целых чисел:</p>
      <pre style="background-color: #1e293b; padding: 10px;">x = 10      # положительное целое
y = -5      # отрицательное целое
z = 0       # ноль
a = 1000000 # большое целое (можно использовать подчеркивания для читаемости: 1_000_000)</pre>

      <h4>Вещественные числа (float)</h4>
      <p>Вещественные числа (числа с плавающей точкой) - это числа с дробной частью. В Python для разделения целой и дробной части используется точка.</p>
      <p>Примеры вещественных чисел:</p>
      <pre style="background-color: #1e293b; padding: 10px;">pi = 3.14159      # положительное вещественное
temperature = -15.5 # отрицательное вещественное
price = 99.99      # цена с копейками/центами</pre>

      <h4>Основные арифметические операции</h4>
      <p>С числами можно выполнять все основные математические операции:</p>
      <pre style="background-color: #1e293b; padding: 10px;">a = 10
b = 3

print(a + b)   # Сложение: 13
print(a - b)   # Вычитание: 7
print(a * b)   # Умножение: 30
print(a / b)   # Деление: 3.3333333333333335 (всегда возвращает float!)
print(a // b)  # Целочисленное деление: 3 (отбрасывает дробную часть)
print(a % b)   # Остаток от деления: 1
print(a ** b)  # Возведение в степень: 1000</pre>

      <h4>Округление чисел</h4>
      <p>Для округления чисел используется функция <code>round()</code>:</p>
      <pre style="background-color: #1e293b; padding: 10px;">number = 3.14159

print(round(number))        # Округление до целого: 3
print(round(number, 2))     # Округление до 2 знаков после запятой: 3.14
print(round(number, 3))     # Округление до 3 знаков после запятой: 3.142

negative = -2.7
print(round(negative))      # Округление отрицательного числа: -3</pre>

      <h4>Преобразование типов</h4>
      <p>Иногда нужно преобразовать один тип числа в другой:</p>
      <pre style="background-color: #1e293b; padding: 10px;">x = 10
y = 3.14

# int() - преобразует в целое число (отбрасывает дробную часть)
print(int(3.9))     # 3
print(int(y))       # 3

# float() - преобразует в вещественное число
print(float(x))     # 10.0
print(float(7))     # 7.0</pre>

      <h3>Задание</h3>
      <p>Напишите программу, которая:</p>
      <ol>
        <li>Создает переменную <code>price = 123.456</code></li>
        <li>Округляет цену до 2 знаков после запятой</li>
        <li>Выводит результат</li>
      </ol>
      <p>Ожидаемый вывод: <code>123.46</code></p>
    </div>
  `,
    tests: `assert True`

},
{
  title: "🧩",
  theory: `
    <div class="theory">
      <p>Собери программу, которая округляет число 7.89 до целого.</p>
      <p>Используй функцию <code>round()</code>.</p>
    </div>
  `,
  drag: ["print", "(", "round", "(", "7.89", ")", ")"],
  solution: "print(round(7.89))",
    tests: `assert True`
},
{
  title: "7. Работа со строками (конкатенация, индексация, методы)",
  theory: `
    <div class="theory">
      <h3>Строки в Python - это последовательности символов, заключенные в кавычки.</h3>
      
      <h4>Создание строк</h4>
      <p>Строки можно создавать с помощью одинарных или двойных кавычек:</p>
      <pre style="background-color: #1e293b; padding: 10px;">name = 'Python'
language = "программирования"
message = "Привет, мир!"</pre>

      <h4>Конкатенация строк (сложение)</h4>
      <p>Строки можно объединять с помощью оператора <code>+</code>:</p>
      <pre style="background-color: #1e293b; padding: 10px;">first_name = "Иван"
last_name = "Петров"
full_name = first_name + " " + last_name
print(full_name)  # Иван Петров

greeting = "Привет, " + first_name + "!"
print(greeting)   # Привет, Иван!</pre>

      <h4>Индексация строк</h4>
      <p>Каждый символ в строке имеет свой индекс (позицию). Индексация начинается с 0:</p>
      <pre style="background-color: #1e293b; padding: 10px;">text = "Python"
print(text[0])   # P - первый символ
print(text[1])   # y - второй символ
print(text[2])   # t - третий символ
print(text[5])   # n - последний символ</pre>

      <p>Также можно использовать отрицательные индексы для доступа к символам с конца строки:</p>
      <pre style="background-color: #1e293b; padding: 10px;">text = "Python"
print(text[-1])  # n - последний символ
print(text[-2])  # o - предпоследний символ
print(text[-6])  # P - первый символ</pre>

      <h4>Срезы (slicing)</h4>
      <p>Можно получать подстроки с помощью срезов:</p>
      <pre style="background-color: #1e293b; padding: 10px;">text = "Программирование"

# text[начало:конец] - символы от начала до конца (не включая конец)
print(text[0:7])    # Програм
print(text[7:16])   # мирование

# text[начало:] - от начала до конца строки
print(text[7:])     # мирование

# text[:конец] - от начала строки до указанного индекса
print(text[:7])     # Програм

# text[начало:конец:шаг] - с шагом
print(text[::2])    # Пормиоаие (каждый второй символ)</pre>

      <h4>Базовые методы строк</h4>
      <p>У строк есть полезные методы (функции), которые выполняют различные операции:</p>
      <pre style="background-color: #1e293b; padding: 10px;">text = "  Привет, Python!  "

# upper() - преобразует все символы в верхний регистр
print(text.upper())      #   ПРИВЕТ, PYTHON!  

# lower() - преобразует все символы в нижний регистр
print(text.lower())      #   привет, python!  

# strip() - удаляет пробелы в начале и конце строки
print(text.strip())      # Привет, Python!

# replace() - заменяет одну подстроку на другую
print(text.replace("Python", "мир"))  #   Привет, мир!  

# len() - возвращает длину строки (это функция, а не метод)
print(len(text))         # 20
print(len(text.strip())) # 14</pre>

      <h4>Многострочные строки</h4>
      <p>Для создания многострочных строк используйте тройные кавычки:</p>
      <pre style="background-color: #1e293b; padding: 10px;">poem = '''Раз, два, три, четыре, пять,
Вышел зайчик погулять.
Вдруг охотник выбегает,
Прямо в зайчика стреляет.'''

print(poem)</pre>

      <h3>Задание</h3>
      <p>Напишите программу, которая:</p>
      <ol>
        <li>Создает переменную <code>text = "Программирование"</code></li>
        <li>Выводит первые 7 символов (срез)</li>
        <li>Выводит длину строки</li>
        <li>Выводит строку в верхнем регистре</li>
      </ol>
      <p>Каждый вывод должен быть на отдельной строке.</p>
    </div>
  `,
    tests: `assert True`
},
{
  title: "🧩",
  theory: `
    <div class="theory">
      <p>Собери программу, которая:</p>
      <ol>
        <li>Создает строку <code>"программирование"</code></li>
        <li>Преобразует ее в верхний регистр</li>
        <li>Выводит результат</li>
      </ol>
      <p>Используй метод <code>upper()</code>.</p>
    </div>
  `,
  drag: ["print", "(", "'программирование'", ".", "upper", "(", ")", ")"],
    tests: `assert True`
},
{
  title: "8. Условные конструкции (if, elif, else)",
  theory: `
    <div class="theory">
      <h3>Условные конструкции позволяют выполнять разные действия в зависимости от условий.</h3>
      
      <h4>Оператор if (если)</h4>
      <p>Выполняет блок кода только если условие истинно (True):</p>
      <pre style="background-color: #1e293b; padding: 10px;">age = 18

if age >= 18:
    print("Вы совершеннолетний")
    print("Можно голосовать")

# Этот код выполнится, так как 18 >= 18 - это True</pre>
      <p>Важно: код внутри блока <code>if</code> должен быть с отступом (обычно 4 пробела).</p>

      <h4>Оператор else (иначе)</h4>
      <p>Выполняет блок кода, если условие в <code>if</code> ложно (False):</p>
      <pre style="background-color: #1e293b; padding: 10px;">temperature = 25

if temperature > 30:
    print("Жарко! Включите кондиционер")
else:
    print("Температура комфортная")
    print("Можно открыть окно")

# Выведет: "Температура комфортная" и "Можно открыть окно"
# так как 25 > 30 - это False</pre>

      <h4>Оператор elif (иначе если)</h4>
      <p>Позволяет проверять несколько условий последовательно:</p>
      <pre style="background-color: #1e293b; padding: 10px;">grade = 85

if grade >= 90:
    print("Оценка: A")
elif grade >= 80:
    print("Оценка: B")
elif grade >= 70:
    print("Оценка: C")
elif grade >= 60:
    print("Оценка: D")
else:
    print("Оценка: F (неудовлетворительно)")

# Выведет: "Оценка: B"
# Проверка идет сверху вниз, выполняется первый подходящий блок</pre>

      <h4>Несколько условий в одном if</h4>
      <p>Можно объединять условия с помощью логических операторов:</p>
      <pre style="background-color: #1e293b; padding: 10px;">age = 25
has_license = True

if age >= 18 and has_license:
    print("Можно водить машину")
else:
    print("Нельзя водить машину")

# Выведет: "Можно водить машину"

time = 14  # 14 часов дня

if time < 12:
    print("Доброе утро!")
elif 12 <= time < 18:
    print("Добрый день!")
else:
    print("Добрый вечер!")

# Выведет: "Добрый день!"</pre>

      <h4>Вложенные условия</h4>
      <p>Условия могут быть вложенными друг в друга:</p>
      <pre style="background-color: #1e293b; padding: 10px;">number = 15

if number > 0:
    print("Число положительное")
    if number % 2 == 0:
        print("И оно четное")
    else:
        print("И оно нечетное")
else:
    print("Число отрицательное или ноль")

# Выведет:
# Число положительное
# И оно нечетное</pre>

      <h4>Сравнение строк в условиях</h4>
      <p>Условия работают и со строками:</p>
      <pre style="background-color: #1e293b; padding: 10px;">name = "Анна"

if name == "Анна":
    print("Привет, Анна!")
elif name == "Иван":
    print("Привет, Иван!")
else:
    print("Привет, незнакомец!")

# Выведет: "Привет, Анна!"</pre>

      <h3>Задание</h3>
      <p>Напишите программу, которая проверяет число и выводит:</p>
      <ul>
        <li>"Число положительное" - если число больше 0</li>
        <li>"Число отрицательное" - если число меньше 0</li>
        <li>"Число равно нулю" - если число равно 0</li>
      </ul>
      <p>Используйте переменную <code>number = -5</code> и конструкцию <code>if-elif-else</code>.</p>
    </div>
  `,
    tests: `assert True`
},
{
  title: "🧩",
  theory: `
    <div class="theory">
      <p>Собери программу, которая проверяет, является ли число положительным.</p>
      <p>Используй переменную <code>x = 10</code> и условие <code>if</code>.</p>
      <p>Если число положительное, выведи "Положительное число".</p>
    </div>
  `,
  drag: ["x", "=", "10", "if", "x", ">", "0", ":", "print", "(", "'Положительное число'", ")"],
    tests: `assert True`
},
{
  title: "9. Циклы (for, while)",
  theory: `
    <div class="theory">
      <h3>Циклы позволяют выполнять один и тот же блок кода несколько раз.</h3>
      
      <h4>Цикл for (для)</h4>
      <p>Используется для перебора элементов последовательности (строки, списка, диапазона чисел):</p>
      <pre style="background-color: #1e293b; padding: 10px;"># Перебор строки
word = "Python"
for letter in word:
    print(letter)

# Выведет:
# P
# y
# t
# h
# o
# n</pre>

      <h4>Функция range() для создания числовых последовательностей</h4>
      <p><code>range()</code> создает последовательность чисел, которую можно использовать в цикле for:</p>
      <pre style="background-color: #1e293b; padding: 10px;"># range(стоп) - от 0 до стоп-1
for i in range(5):
    print(i)

# Выведет:
# 0
# 1
# 2
# 3
# 4

# range(старт, стоп) - от старт до стоп-1
for i in range(2, 6):
    print(i)

# Выведет:
# 2
# 3
# 4
# 5

# range(старт, стоп, шаг) - с указанным шагом
for i in range(0, 10, 2):
    print(i)

# Выведет:
# 0
# 2
# 4
# 6
# 8</pre>

      <h4>Цикл while (пока)</h4>
      <p>Выполняет блок кода, пока условие истинно (True):</p>
      <pre style="background-color: #1e293b; padding: 10px;"># Простой счетчик
count = 1
while count <= 5:
    print(f"Счет: {count}")
    count += 1  # Увеличиваем count на 1

# Выведет:
# Счет: 1
# Счет: 2
# Счет: 3
# Счет: 4
# Счет: 5</pre>

      <h4>Управление циклами: break и continue</h4>
      <p><code>break</code> - немедленно завершает цикл:</p>
      <pre style="background-color: #1e293b; padding: 10px;">for i in range(10):
    if i == 5:
        break  # Выход из цикла при i = 5
    print(i)

# Выведет:
# 0
# 1
# 2
# 3
# 4</pre>

      <p><code>continue</code> - пропускает текущую итерацию и переходит к следующей:</p>
      <pre style="background-color: #1e293b; padding: 10px;">for i in range(5):
    if i == 2:
        continue  # Пропускаем итерацию при i = 2
    print(i)

# Выведет:
# 0
# 1
# 3
# 4</pre>

      <h4>Вложенные циклы</h4>
      <p>Циклы могут быть вложенными (один цикл внутри другого):</p>
      <pre style="background-color: #1e293b; padding: 10px;"># Таблица умножения (частично)
for i in range(1, 4):      # Внешний цикл
    for j in range(1, 4):  # Внутренний цикл
        print(f"{i} × {j} = {i * j}")
    print()  # Пустая строка между блоками

# Выведет:
# 1 × 1 = 1
# 1 × 2 = 2
# 1 × 3 = 3
# 
# 2 × 1 = 2
# 2 × 2 = 4
# 2 × 3 = 6
# 
# 3 × 1 = 3
# 3 × 2 = 6
# 3 × 3 = 9</pre>

      <h4>Бесконечный цикл и его прерывание</h4>
      <p>Цикл while может стать бесконечным, если условие всегда истинно:</p>
      <pre style="background-color: #1e293b; padding: 10px;"># Пример с безопасным прерыванием
counter = 0
while True:  # Бесконечный цикл
    print(f"Итерация: {counter}")
    counter += 1
    if counter >= 5:
        break  # Выход из бесконечного цикла

# Выведет:
# Итерация: 0
# Итерация: 1
# Итерация: 2
# Итерация: 3
# Итерация: 4</pre>

      <h4>Цикл for с else</h4>
      <p>Блок <code>else</code> выполняется после завершения цикла for, если не было break:</p>
      <pre style="background-color: #1e293b; padding: 10px;">for i in range(3):
    print(f"Итерация {i}")
else:
    print("Цикл завершен успешно")

# Выведет:
# Итерация 0
# Итерация 1
# Итерация 2
# Цикл завершен успешно</pre>

      <h3>Задание</h3>
      <p>Напишите программу, которая:</p>
      <ol>
        <li>Использует цикл <code>for</code> для чисел от 1 до 10</li>
        <li>Выводит только четные числа</li>
        <li>Использует оператор <code>continue</code> для пропуска нечетных чисел</li>
      </ol>
      <p>Подсказка: число четное, если остаток от деления на 2 равен 0 (<code>i % 2 == 0</code>).</p>
    </div>
  `,
    tests: `assert True`
},
{
  title: "🧩",
  theory: `
    <div class="theory">
      <p>Собери программу, которая выводит числа от 0 до 4.</p>
      <p>Используй цикл <code>for</code> и функцию <code>range(5)</code>.</p>
    </div>
  `,
  drag: ["for", "i", "in", "range", "(", "5", ")", ":", "print", "(", "i", ")"],
    tests: `assert True`
}


];

function renderLevels() {
  levelsEl.innerHTML = "";
  LESSONS.forEach((l, i) => {
    const li = document.createElement("li");
    li.textContent = l.title;
    if (i + 1 > state.level) li.classList.add("locked");
    if (i + 1 === state.level) li.classList.add("active");
    li.onclick = () => {
      if (i + 1 <= state.level) loadLesson(i);
    };
    levelsEl.appendChild(li);
  });
}

function loadLesson(i) {
  const lesson = LESSONS[i];
  titleEl.textContent = lesson.title;
  theoryEl.innerHTML = lesson.theory;
  editor.value = "";
  output.textContent = "";
  dragArea.innerHTML = "";

  if (lesson.drag) initDrag(lesson);
}

function initDrag(lesson) {
  const zone = document.createElement("div");
  dragArea.appendChild(zone);

  lesson.drag.forEach(b => {
    const el = document.createElement("div");
    el.className = "block";
    el.textContent = b;
    el.onclick = () => {
      editor.value += b.includes("print") ? b : b + " ";
    };
    dragArea.appendChild(el);
  });
}

checkBtn.onclick = async () => {
  if (!pyodideReady) {
    alert("⏳ Подождите, Python ещё загружается...");
    return;
  }

  const lesson = LESSONS[state.level - 1];
  const result = await runPython(editor.value, lesson.tests);

  output.textContent = result.replace("__OK__", "").trim();

  if (result && result.includes("__OK__")) {
  state.points += 10;

  if (state.level >= LESSONS.length) {
    localStorage.setItem(STORAGE, JSON.stringify(state));
    updateUI();
    renderLevels();
    showFinishScreen();
    return;
  }

  state.level++;
  alert("✅ Уровень пройден!");
} else {
    state.lives--;
    alert("❌ Решение неверное. Осталось жизней: " + state.lives);
  }

  if (state.lives <= 0) {
    alert("Игра окончена. Прогресс сброшен.");
    state = { level: 1, lives: 5, points: 0 };
  }

  localStorage.setItem(STORAGE, JSON.stringify(state));
  updateUI();
  renderLevels();
  loadLesson(state.level - 1);
};

updateUI();
renderLevels();
loadLesson(state.level - 1);

function showFinishScreen() {
  titleEl.textContent = "🎉 Поздравляем!";
  theoryEl.innerHTML = `
    <div class="theory" style="text-align:center">
      <h2>Вы прошли весь курс Python 🐍</h2>
      <p style="font-size:18px">
        Вы изучили основы Python: ввод и вывод данных, переменные, условия,
        циклы, строки и числа.
      </p>

      <p style="margin-top:20px;font-size:20px">
        ⭐ Набрано очков: <b>${state.points}</b>
      </p>

      <div style="margin-top:30px">
        <button id="restart-course">🔄 Начать заново</button>
        <a href="theory.html">
          <button style="margin-left:10px">📘 Справочник</button>
        </a>
      </div>
    </div>
  `;

  editor.style.display = "none";
  dragArea.innerHTML = "";
  output.textContent = "";

  document.getElementById("restart-course").onclick = () => {
    state = { level: 1, lives: 5, points: 0 };
    localStorage.setItem(STORAGE, JSON.stringify(state));
    editor.style.display = "block";
    updateUI();
    renderLevels();
    loadLesson(0);
  };
}