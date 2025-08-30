import UserCard from "./UserCard";

const peopleToFollow = [
  { name: "Alena Gouse", following: false },
  { name: "Ruben Bator", following: true },
  { name: "Aspen Stanton", following: false },
  { name: "Madelyn George", following: false },
];

const Follow = () => {
  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-semibold text-lg mb-4">People To Follow</h3>
      <div className="space-y-4">
          {
            peopleToFollow.map((person,idx) =>(
              <UserCard key={idx} person = {person} />
            ))
          }
      </div>
    </div>
  );
};
export default Follow;
