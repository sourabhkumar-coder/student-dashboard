function Card(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">

      <h2 className="text-xl font-bold">
        {props.title}
      </h2>

      <p className="text-3xl mt-3">
        {props.value}
      </p>

    </div>
  );
}

export default Card;