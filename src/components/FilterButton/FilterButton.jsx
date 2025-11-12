const FilterButton = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${isActive ? "btn-primary" : "btn-secondary"} mx-2`}
      style={{
        borderRadius: "8px",
        transition: "all 0.2s ease-in-out",
      }}
    >
      {label}
    </button>
  );
};

export default FilterButton;
