const Avatar = ({ name }) => {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return <div className="avatar">{initials}</div>;
};

export default Avatar;
