import Button from '../Buttons/Button';

export default function Task3() {
  return (
    <div className="p-10 space-y-8">
      <h2 className="text-xl font-bold">Варианты кнопок</h2>
      
      {/* Ряд кнопок как на фото */}
      <div className="flex gap-4">
        <Button variant="gray">Просмотреть</Button>
        <Button variant="red">Просмотреть</Button>
        <Button variant="redSolid">Просмотреть</Button>
        <Button variant="gray">Просмотреть ➔</Button>
        <Button variant="green">Просмотреть</Button>
        <Button variant="lightGreen">Просмотреть</Button>
      </div>

      <div className="flex gap-4">
        <Button variant="gray" status="disabled">Просмотреть</Button>
        <Button variant="red" status="disabled">Просмотреть</Button>
        <Button variant="redDark" status="disabled">Просмотреть</Button>
        <Button variant="gray" status="disabled">Просмотреть ➔</Button>
        <Button variant="green" status="disabled">Просмотреть</Button>
        <Button variant="lightGreen" status="disabled">Просмотреть</Button>
      </div>

      <hr className="my-8" />

      {/* Панель инструментов */}
      <div className="flex gap-4">
        <Button variant="gray" icon="✎">Редактировать</Button>
        <Button variant="gray" icon="↑">Выгрузить в Excel</Button>
        <Button variant="gray" icon="✖">Удалить список</Button>
        <Button variant="gray" icon="🖨">Распечатать</Button>
        <Button variant="gray" icon="↓">Загрузить из файла</Button>
      </div>
    </div>
  );
}