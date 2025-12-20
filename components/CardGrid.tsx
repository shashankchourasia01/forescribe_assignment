const cards = [
  {
    title: "Flatfile",
    subtitle: "Project Management",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
  {
    title: "ChatGPT",
    subtitle: "Project Management",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/gpt.png",
  },
  {
    title: "Notion",
    subtitle: "Project Management",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/notion.png",
  },
  {
    title: "LinkedIn",
    subtitle: "Project Management",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/Linkedin.png",
  },
  {
    title: "Canva",
    subtitle: "Project Management",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/Canva.png",
  },
  {
    title: "Ariana",
    subtitle: "Customer Support",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/two.png",
  },
  {
    title: "Andrew",
    subtitle: "Customer Support",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/three.png",
  },
  {
    title: "Kate",
    subtitle: "Customer Support",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/kate.png",
  },
  {
    title: "Jane Mary",
    subtitle: "Customer Support",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/jane.png",
  },
  {
    title: "Paul",
    subtitle: "Customer Support",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/paul.png",
  },
  {
    title: "Skype",
    subtitle: "Communication",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
  {
    title: "AWS",
    subtitle: "Cloud Platform",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
  {
    title: "Mailchimp",
    subtitle: "Marketing",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
  {
    title: "Namecheap",
    subtitle: "Domain Services",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
  {
    title: "Slack",
    subtitle: "Team Communication",
    description:
      "We automatically resolve 25% of customer queries across desktop and mobile using Intercom bots.",
    image: "/users/one.png",
  },
];


import Image from "next/image";

export default function CardGrid() {
  return (
    <div className="absolute inset-0 p-4">
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-5 
          gap-2
        "
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className={`
              bg-white 
              rounded-xl 
              shadow-md 
              overflow-hidden 
              transition 
              hover:scale-[1.02]
              
              /* staggered effect */
              ${index % 5 === 0 ? "mt-0" : ""}
              ${index % 5 === 1 ? "mt-8" : ""}
              ${index % 5 === 2 ? "mt-4" : ""}
              ${index % 5 === 3 ? "mt-12" : ""}
              ${index % 5 === 4 ? "mt-6" : ""}
            `}
          >
            {/* Image section */}
            <div className="relative mx-4 mt-4 h-28 rounded-xl overflow-hidden">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content section */}
            <div className="pt-10 px-4 text-center">
              <h3 className="font-semibold text-sm text-gray-900">
                {card.title}
              </h3>

              <p className="mt-2 mb-6 text-xs text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

