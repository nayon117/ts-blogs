import Follow from "./components/Follow";
import Navigation from "./components/Navigation";

const App = () => {
  return (
    <div>
      <Navigation />
      <div className="flex justify-center">
        <div className="w-[30%]">
          <Follow/>
        </div>
      </div>
    </div>
  );
};
export default App;
