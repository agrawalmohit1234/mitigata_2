const SelectionBubble = ({ count }) => {
  if (!count) return null;
  return <div className="selection-bubble">{count} selected</div>;
};

export default SelectionBubble;
