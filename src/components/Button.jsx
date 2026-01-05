const Button = ({ children, normal = true,round=false, ...rest }) => {
  return (
    <>
        <button
          style={{
            color: normal ? "black" : "red",
            border: "1px solid",
            borderColor: normal ? "#ccc" : "red",
            background: normal ? "rgba(190, 242, 100)" : "#ffeaea",
            borderRadius: round ? '50%' : 4,
            padding: "8px 8px",
            cursor: "pointer",
          }}
          className="font-semibold active:scale-90 transition"
          {...rest}
        >
          {children}
        </button>
    </>
  );
};

export default Button;
