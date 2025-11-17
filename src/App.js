import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Sarah Chen',
        bio: 'Software engineer and tech enthusiast with a passion for building innovative solutions. Love hiking, photography, and exploring new technologies.',
        imgSrc: 'https://imageio.forbes.com/specials-images/imageserve/5c928fa04bbe6f52641ab341/0x0.jpg?format=jpg&crop=2124,2123,x980,y756,safe&height=416&width=416&fit=bounds',
        profession: 'Senior Software Engineer'
      },
      shows: false,
      mountTime: Date.now()
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.forceUpdate();
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  getTimeSinceMount = () => {
    const seconds = Math.floor((Date.now() - this.state.mountTime) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  }

  render() {
    const { person, shows } = this.state;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Person Profile App
            </h1>
            
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 text-center">
                Time since component mounted: <span className="font-semibold text-blue-600">{this.getTimeSinceMount()}</span>
              </p>
            </div>

            <div className="text-center mb-6">
              <button
                onClick={this.toggleShow}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
              >
                {shows ? 'Hide Profile' : 'Show Profile'}
              </button>
            </div>

            {shows && (
              <div className="mt-8 animate-fadeIn">
                <div className="flex flex-col items-center">
                  <img
                    src={person.imgSrc}
                    alt={person.fullName}
                    className="w-40 h-40 rounded-full object-cover shadow-lg mb-6"
                  />
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {person.fullName}
                  </h2>
                  <p className="text-indigo-600 font-semibold mb-4">
                    {person.profession}
                  </p>
                  <p className="text-gray-600 text-center leading-relaxed max-w-lg">
                    {person.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
          }
        `}</style>
      </div>
    );
  }
}

export default App;