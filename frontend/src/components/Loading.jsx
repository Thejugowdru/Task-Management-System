
import '../assets/css/loading.css';
import Sidebar from './Sidebar';

const Loading = () => {
  return (
    <div className="tm-loading-layout">

      <Sidebar />

      <main className="tm-loading-main">

        <div className="tm-loading-content">

          <div className="tm-loading-spinner">
            <span></span>
          </div>

          <h3>Loading task details</h3>

          <p>
            Please wait while we prepare your task information.
          </p>

          <div className="tm-loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </main>

    </div>
  );
};

export default Loading;
