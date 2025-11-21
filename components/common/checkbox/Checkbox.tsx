import './style.scss';

type Props = {
  label: string;
  name: string;
  id?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  checked: boolean;
};

const Checkbox: React.FC<Props> = ({ label, name, id = name, onChange, checked }) => {
  return (
    <div className={`checkbox`}>
      <input
        type="checkbox"
        name={name}
        onChange={onChange}
        checked={checked}
        id={id}
        className="appearance-none"
      />
      <label htmlFor={id}>
        <div className="check" />
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
