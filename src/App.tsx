import Art from "./assets/art.jpg";
import CollectionComponent from "./components/CollectionComponent";
import DayAndTime from "./components/DayAndTime";
import Data from "./data/data.json";

function App() {
  return (
    <>
      <div className="w-screen md:pt-0 pt-8 h-screen flex items-center justify-center">
        <div className="flex flex-row items-center justify-center lg:justify-between w-full lg:w-[90vw] xl:w-[60vw] h-full">
          <img
            src={Art}
            className="w-80 hidden lg:block border-foreground border-2"
            alt=""
          />
          <div className="flex flex-col h-full items-center gap-8 justify-center">
            <DayAndTime
              twelveHourClock={Data.twelveHourClock}
              showSeconds={Data.showSeconds}
            />
            <div className="md:flex grid grid-cols-2 flex-row gap-8 md:gap-12">
              {Data.collections.map((collection) => (
                <CollectionComponent collection={collection} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
