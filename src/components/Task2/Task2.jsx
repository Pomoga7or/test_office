import { Link } from 'react-router-dom';
import './Task2.css';

export default function Task2() {
  return (
    <div className="min-h-screen bg-[#dcdcdc] flex flex-col items-center py-12 px-4">
      {/* Шапка формы */}
      <div className="w-full max-w-[700px] flex justify-between items-end mb-6 px-4">
        <h1 className="text-4xl font-bold text-[#333]">Заполните поля</h1>
        <span className="text-sm text-[#333] italic">ну пожалуйста</span>
      </div>

      {/* Основной контейнер с эффектом бумаги */}
      <div className="paper-stack w-full max-w-[700px] bg-white shadow-lg overflow-hidden">
        <form className="flex flex-col">
          
          {/* Секция Основное */}
          <div className="p-10 flex flex-col items-center space-y-6">
            <h2 className="text-2xl text-[#333]">Основное</h2>
            
            <div className="flex items-center w-full max-w-md">
              <label className="w-1/3 text-right pr-6 text-gray-600 text-sm">Имя</label>
              <input 
                type="text" 
                placeholder="по паспорту"
                className="w-2/3 border border-gray-200 p-2 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>

            <div className="flex items-center w-full max-w-md">
              <label className="w-1/3 text-right pr-6 text-gray-600 text-sm leading-tight">
                Цвет вашего настроения
              </label>
              <div className="w-2/3 flex">
                 <div className="w-16 h-8 bg-blue-700 border border-6 border-gray-300 shadow-inner"></div>
              </div>
            </div>
          </div>

          {/* Секция Дополнительное (желтая) */}
          <div className="bg-[#fff9c4] p-10 flex flex-col items-center space-y-4 border-y border-gray-100">
            <h2 className="text-2xl text-[#333]">Дополнительное</h2>
            <div className="flex w-full max-w-md">
              <label className="w-1/3 text-right pr-6 text-gray-600 text-sm">Комментарий</label>
              <textarea 
                rows="4"
                placeholder="Напишите хоть что-нибудь. Если хотите, конечно."
                className="w-2/3 bg-white border border-gray-200 p-2 text-sm focus:outline-none resize-none"
              ></textarea>
            </div>
          </div>

          {/* Нижняя часть (инпуты и кнопка) */}
          <div className="p-10 flex flex-col items-center space-y-6">
            
            <div className="flex items-center space-x-3 w-full max-w-md justify-center">
              <input type="radio" id="radio1" name="simple" className="w-4 h-4" />
              <label htmlFor="radio1" className="text-sm text-gray-600">Ну а тут просто полежит радиобатон</label>
            </div>

            <div className="flex items-start space-x-3 w-full max-w-md justify-center">
              <input type="checkbox" id="check1" className="mt-1 w-4 h-4" defaultChecked />
              <label htmlFor="check1" className="text-sm text-gray-600 leading-tight">
                Соглашаюсь на всё, что бы вы не придумали и осознаю, что это может означать <a href="#" className="text-blue-600 underline">что угодно</a>
              </label>
            </div>

            <button 
              type="button"
              className="mt-4 bg-gradient-to-b from-[#7e57c2] to-[#5e35b1] text-white px-10 py-3 rounded-lg font-bold text-xl shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              Отправить все мои данные
            </button>
          </div>
        </form>
      </div>

      {/* Кнопка перехода к следующему заданию */}
      <div className="mt-12">
        <Link 
          to="/task3" 
          className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-xl"
        >
          К кнопкам →
        </Link>
      </div>
    </div>
  );
}