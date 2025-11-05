import { TextInput } from "../TextInput";
import { SaveButton } from "../SaveButton";
import "./todo-form.style.css";

export function ToDoForm({ onSubmit, defaultValue }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const description = formData.get("description");
    onSubmit(description);
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <TextInput
        placeholder="Digite o item que deseja adicionar"
        required
        name="description"
        defaultValue={defaultValue}
      />
      <SaveButton>Salvar Item</SaveButton>
    </form>
  );
}
