import React, {
  useState,
  useRef,
} from "react";
import "./App.css";

// type ParamType = "string" | "number" | "boolean"...;
type ParamType = "string";
interface Param {
  id: number;
  name: string;
  type?: ParamType;
}

interface ParamValue {
  paramId: number;
  value: string;
}

interface Color {
  id: number;
  value: string;
}

interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

interface ParamFieldProps<T = string> {
  param: Param;
  value: T;
  onChange: (id: number, value: T) => void;
}

const StringParamField: React.FC<ParamFieldProps<string>> = ({
  param,
  value,
  onChange,
}) => (
  <div className={"input-component"}>
    <span className={"label"}>{param.name}</span>
    <input
      type="text"
      name={param.name}
      value={value}
      className="input"
      aria-label={param.name}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

interface Props {
  params: Param[];
  model: Model;
}

interface State {
  paramValues: Record<number, ParamValue>;
}

export class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    const initialValues: Record<number, ParamValue> = {};
    props.model.paramValues.forEach((pv) => {
      initialValues[pv.paramId] = { ...pv };
    });

    this.state = {
      paramValues: initialValues,
    };
  }

  private handleChange = (paramId: number, value: string) => {
    this.setState((state) => ({
      paramValues: {
        ...state.paramValues,
        [paramId]: { paramId, value },
      },
    }));
  };

  public getModel(): Model {
    return {
      ...this.props.model,
      paramValues: Object.values(this.state.paramValues),
    };
  }

  render() {
    const { params } = this.props;
    const { paramValues } = this.state;

    return (
      <div className="editor">
        {params.map((param) => {
          const currentValue = paramValues[param.id]?.value ?? "";

          switch (param.type) {
            case "string":
            default:
              return (
                <StringParamField
                  key={param.id}
                  param={param}
                  value={currentValue}
                  onChange={(v: string) => this.handleChange(param.id, v)}
                />
              );
          }
        })}
      </div>
    );
  }
}

const params = [
  {
    id: 1,
    name: "Назначение",
  },
  {
    id: 2,
    name: "Длина",
  },
];

const model = {
  paramValues: [
    {
      paramId: 1,
      value: "повседневное",
    },
    {
      paramId: 2,
      value: "макси",
    },
  ],
};

export const App: React.FC = () => {
  const editorRef = useRef<ParamEditor | null>(null);
  const [updatedModel, seUpdatedModel] = useState("");

  const getModel = () => {
    seUpdatedModel(editorRef.current?.getModel());
    console.log(updatedModel);
  };

  return (
    <div>
      <ParamEditor ref={editorRef} params={params} model={model} />

      <button onClick={getModel}>getModel</button>
      {updatedModel && <p className="result">{JSON.stringify(updatedModel)}</p>}
    </div>
  );
};
