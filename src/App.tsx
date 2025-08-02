import { useState } from "react";

function App() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [isDarkMode, setIsDarkMode] = useState(
    window.localStorage.getItem("theme") === "true"
  );

  const toggleAccordion = (index: number) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    window.localStorage.setItem("theme", JSON.stringify(!isDarkMode));
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 bg-background text-foreground ${
        isDarkMode ? "dark" : ""
      }`}
    >
      <section className="container pt-20 pb-20 font-dm-sans">
        <div className="flex flex-col items-center gap-20">
          <div className="fixed top-6 right-6 z-10">
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-full transition-all duration-300 ${
                isDarkMode
                  ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
                </svg>
              )}
            </button>
          </div>

          <h1 className="sm:text-heading-primary xs:text-heading-primary-small-screen text-center font-bold text-heading-primary">
            Frequently asked questions
          </h1>
          <div className="flex flex-col w-full ">
            {[...Array(5)].map((_, index) => {
              const isExpanded = expandedItems.has(index);
              return (
                <div
                  key={index}
                  className="first:border-t border-b border-border py-6 transition-colors duration-300"
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleAccordion(index)}
                  >
                    <h2 className="font-bold xs:text-heading-secondary-small-screen sm:text-heading-secondary">
                      Q{index + 1}. Lorem ipsum dolor sit amet consectetur?
                    </h2>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-plus-icon lucide-plus transition-transform duration-500 ease-in-out"
                    >
                      <path
                        d="M5 12h14"
                        className="transition-opacity duration-500 ease-in-out opacity-100"
                      />
                      <path
                        d="M12 5v14"
                        className={`transition-opacity duration-500 ease-in-out ${
                          isExpanded ? "opacity-0" : "opacity-100"
                        }`}
                      />
                    </svg>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isExpanded
                        ? "max-h-96 opacity-100 mt-8"
                        : "max-h-0 opacity-0 mt-0"
                    }`}
                  >
                    <p className="sm:text-paragraph xs:text-paragraph-small-screen">
                      Lorem ipsum dolor sit amet consectetur. Sit mauris ante
                      sed ullamcorper adipiscing. Cras tortor nunc sed risus sit
                      dictum gravida nunc facilisis. Vulputate sit risus ornare
                      integer ut faucibus posuere. Fringilla eros pulvinar
                      lectus arcu adipiscing nunc. At posuere faucibus urna
                      mattis ipsum velit augue penatibus elementum. Interdum
                      sagittis mi lorem vitae dolor. In diam pulvinar leo elit
                      massa varius aliquam eget. Ut proin urna in sit sodales.
                      Fermentum viverra nisl pellentesque tortor fermentum proin
                      justo purus mollis. Lorem ultrices integer nulla nulla
                      enim amet scelerisque porta eu. Orci dictumst integer
                      auctor turpis venenatis.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
