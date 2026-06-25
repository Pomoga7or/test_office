import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Task1.css';

const Card = ({ title, text, className }) => (
  <motion.div
    whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
    className={`p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center cursor-pointer ${className}`}
  >
    <h2 className="text-3xl font-extrabold mb-4">{title}</h2>
    <p className="text-lg opacity-90 leading-relaxed">{text}</p>
  </motion.div>
);

export default function Task1() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl text-white font-bold mb-12">Важные мысли</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <Card 
          className="bg-gradient-to-tr from-cyan-400 to-blue-600 text-white"
          title="Про код"
          text="Пишу код, чтобы он работал. Иногда он даже делает то, что нужно. В основном общаюсь с ошибками в консоли, как с лучшими друзьями. Главное — вовремя сохранить проект, пока всё не развалилось."
        />
        <Card 
          className="bg-white text-slate-900 border-t-8 border-indigo-500"
          title="Про дизайн"
          text="Сделал всё минималистично, чтобы вы не запутались. Убрал всё лишнее, даже то, что было нужно. Теперь это выглядит стильно, но никто не знает, куда нажимать. Зато красиво!"
        />
        <Card 
          className="bg-slate-800 text-pink-400 border-2 border-pink-500"
          title="Про жизнь"
          text="Живу в стиле киберпанка: кофе вместо крови, неон в глазах и вечный дедлайн. Анимации летают, кнопки прыгают, я пытаюсь не сойти с ума. Зато выглядит футуристично, да?"
        />
      </div>
      
      <div className="mt-16">
        <Link to="/task2" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-all shadow-lg">
          Вперёд, к форме!
        </Link>
      </div>
    </div>
  );
}