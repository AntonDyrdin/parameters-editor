import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ParamEditor, App } from "./App"; // путь к вашему компоненту

const params = [
  { id: 1, name: "Назначение" },
  { id: 2, name: "Длина" },
];

const model = {
  paramValues: [
    { paramId: 1, value: "повседневное" },
    { paramId: 2, value: "макси" },
  ],
};

describe("ParamEditor", () => {
  it("отображает поля ввода для каждого параметра из params", () => {
    render(<ParamEditor params={params} model={model} />);

    // Проверка, что поля отображаются по имени
    params.forEach((param) => {
      expect(screen.getByRole("textbox", { name: param.name })).toBeInTheDocument();
    });
  });

  it("инициализирует значения из model.paramValues", () => {
    render(<ParamEditor params={params} model={model} />);

    // Проверка, что значения из model.paramValues отображаются в полях
    expect(screen.getByRole("textbox", { name: "Назначение" })).toHaveValue("повседневное");
    expect(screen.getByRole("textbox", { name: "Длина" })).toHaveValue("макси");
  });

  it("обновляет состояние после изменений и возвращает правильную модель", () => {
    const editorRef = React.createRef<ParamEditor | null>(null);
    render(<ParamEditor ref={editorRef} params={params} model={model} />);

    fireEvent.change(screen.getByRole("textbox", { name: "Назначение" }), {
      target: { value: "спортивное" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Длина" }), {
      target: { value: "мини" },
    });


    const currentModel = editorRef.current.getModel();

    expect(currentModel.paramValues.find((paramValue) => (paramValue.paramId === 1)).value).toBe("спортивное");
    expect(currentModel.paramValues.find((paramValue) => (paramValue.paramId === 2)).value).toBe("мини");

    // Должен быть изменен в соответствии с новым состоянием
    expect(screen.getByRole("textbox", { name: "Назначение" })).toHaveValue("спортивное");
    expect(screen.getByRole("textbox", { name: "Длина" })).toHaveValue("мини");
  });
});

describe("App", () => {
  it("По клику getModel отображается актуальная модель", async () => {
    render(<App />);

    // Начальное состояние
    expect(screen.queryByText(/повседневное/i)).toBeNull();

    // Заполняем поля
    fireEvent.change(screen.getByRole("textbox", { name: "Назначение" }), {
      target: { value: "спортивное" },
    });

    fireEvent.change(screen.getByRole("textbox", { name: "Длина" }), {
      target: { value: "мини" },
    });

    // Кликаем на кнопку, чтобы получить модель
    fireEvent.click(screen.getByText("getModel"));

    // Ожидаем, что отобразится новая модель
    expect(screen.getByText(/спортивное/)).toBeInTheDocument();
    expect(screen.getByText(/мини/)).toBeInTheDocument();
  });
});
