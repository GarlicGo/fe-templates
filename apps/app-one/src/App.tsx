import { DATE_TIME_FORMAT } from '@package/common';
import { TestEnum } from '@package/data';
import { ExampleComponent } from '@package/components';

const App = () => {
  return (
    <div className="mt-10">
      <div className="text-3xl font-bold underline text-amber-600">App admin</div>
      <div>@package/common: {DATE_TIME_FORMAT}</div>
      <div>@package/data: {JSON.stringify(TestEnum)}</div>
      <div>
        <div>@package/components</div>
        <ExampleComponent />
      </div>
    </div>
  );
};

export default App;
