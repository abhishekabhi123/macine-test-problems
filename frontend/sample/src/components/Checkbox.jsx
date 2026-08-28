import "../checkbox.css";

export default function Checkbox({ data, checked, setChecked }) {
  return (
    <div>
      {data.map((item) => {
        return (
          <div className="parent-checkbox" key={item.id}>
            <label> {item.name}</label>
            <input
              type="checkbox"
              checked={checked[item.id] || false}
              onChange={(e) => {
                setChecked(e, item.id);
              }}
            />
            {item.children.length > 0 && (
              <Checkbox
                data={item.children}
                checked={checked}
                setChecked={setChecked}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
