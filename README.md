# Adventure Weaver ✍️✨

## Unleash Your Inner Storyteller with AI-Powered Inspiration

Welcome, aspiring authors, game designers, screenwriters, and every creative mind in between! Are you staring at a blank page, grappling with writer's block, or struggling to flesh out your next narrative masterpiece? Do you dream of a world where plot points practically write themselves, and characters spring to life with a mere thought?

Look no further! The **Adventure Weaver** is your ultimate creative companion, a magical loom powered by cutting-edge AI that spins your wildest ideas into fully-fledged narrative outlines, adventure concepts, or world-building foundations. Just give it a prompt, and watch as it dispatches its digital research agents to scour the realms of information, returning with a treasure trove of inspiration tailored just for you!

---

## 🌟 Features That Will Ignite Your Imagination

* **Prompt-Powered Narrative Generation:** Describe the story, adventure, or world you envision, and let the Weaver craft a unique scenario, complete with:
  * **Compelling Titles:** Hook your audience from the start!
  * **Intriguing Summaries:** Get the gist of your concept at a glance.
  * **Dynamic Plot Hooks/Story Beats:** Give your narrative direction and intrigue.
  * **Memorable Characters:** Populate your world with personalities they'll remember.
  * **Vivid Locations:** Set the scene for unforgettable moments.
* **AI-Driven Research & Exploration:** Intelligent agents delve into the vast expanse of online lore (blogs, wikis, forums, articles) to gather ideas and ensure your creation is fresh and exciting.
  * **Source Exploration:** Dive deep into the research sources the AI used to generate your content, understanding the foundations of its inspiration.
  * **Similar Page Discovery:** Expand your research by finding web pages similar to your initial sources, perfect for deep-diving into specific themes, historical contexts, or genre conventions to truly build out your world.
  * **Interactive Knowledge Graph:** Visualize the connections between your adventure and its sources using an interactive graph, helping you explore the web of inspiration.
* **Inspiration on Demand:** Stuck for ideas? The Weaver provides a curated list of prompt suggestions to kickstart your creativity.
* **Sleek & Intuitive UI:** Built with modern web technologies, the interface is a joy to use, letting you focus on the fun part: creating!

---

## 🛠️ Technologies Under the Hood (The Magic Behind the Curtain)

This project showcases the magic of modern web development and AI integration. We're leveraging:

* **Next.js 15:** The React framework for production, providing a robust and scalable foundation.
* **React 18:** For building dynamic and responsive user interfaces.
* **TypeScript:** Ensuring type safety and developer happiness.
* **Tailwind CSS:** For rapid and consistent styling, making everything look sharp.
* **Radix UI:** Providing accessible and unstyled components for a solid UI foundation.
* **AI SDK (`@ai-sdk/openai`):** Used for generating creative prompt suggestions and interacting with LLMs.
* **Exa.js:** The core engine powering adventure generation and intelligent web research, allowing our AI to find relevant information, explore sources, and discover similar content.
* **Zod & React Hook Form:** For robust form validation and management.
* **Lucide React:** Beautiful and customizable open-source icons.
* **D3.js:** Used for the interactive Inspiration Explorer graph visualization, allowing users to explore the connections between their adventure and its sources.

---

## 🚀 Getting Started (Embark on Your Journey!)

To get this story generator up and running on your local machine, follow these steps:

### Prerequisites

Make sure you have the following installed:

* Node.js (v18.x or higher recommended)
* npm (comes with Node.js)
* An API key for Exa.js (for the research capabilities)
* An API key for your chosen AI model provider (e.g., OpenAI or an OpenAI compatible API endpoint)

### Installation

1. **Clone the repository:**

    ```bash
    git clone https://github.com/MichaelSolati/adventure-weaver.git
    cd adventure-weaver
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your API keys and configuration:

    ```txt
    EXA_API_KEY=exa_api_key_here
    LLM_API_KEY=llm_api_key_here
    LLM_MODEL=llm_model_here
    LLM_API_URL=llm_api_url_here # Optional, requires a OpenAI compatible API endpoint
    ```

## ⚙️ Configuration

The application is configured using environment variables. You can set these in a `.env.local` file in the root directory.

| Variable | Description | Default |
| :--- | :--- | :--- |
| `EXA_API_KEY` | **Required.** Your API key for Exa.js. | N/A |
| `LLM_API_KEY` | **Required.** Your API key for the OpenAI API (or compatible provider). | N/A |
| `LLM_MODEL` | **Required.** The specific AI model to use. | N/A |
| `LLM_API_URL` | The base URL for the AI model API (requires an OpenAI compatible API endpoint). | N/A |

## 🏗️ Architecture

Adventure Weaver is built on a modern stack designed for performance and flexibility:

*   **Frontend:** Next.js 15 (App Router) with React 18, TypeScript, and Tailwind CSS.
*   **AI Integration:** The Vercel AI SDK (`@ai-sdk/openai`) is used for generating creative prompt suggestions.
*   **Research & Generation Engine:** Exa.js powers the core adventure generation and research capabilities, searching the web for relevant lore and synthesizing it into a unique narrative.
*   **State Management:** React Context and Hooks are used for local state management.
*   **Validation:** Zod is used for schema validation of both user input and AI-generated structured data.

### Running the Development Server

Once everything is set up, you can start the development server:

```bash
npm run dev
```

The application will be accessible at `http://localhost:3000` (or another port if 3000 is in use).

---

## 🗺️ Usage (Crafting Your First Story)

1. **Open your browser** and navigate to `http://localhost:3000`.
2. **Enter your prompt** in the provided text area. Be as descriptive or as concise as you like! For example:
    * "A gritty cyberpunk heist to steal data from a megacorp's skyscraper."
    * "A whimsical fairy tale where a lost gnome must find his way home through an enchanted forest."
    * "A cosmic horror mystery set on a derelict space station."
3. **Click "Generate Narrative"** and watch the magic happen! The AI will process your request, and you'll be redirected to a page displaying your newly woven story outline.
4. **Explore Suggestions:** If you're feeling uninspired, check out the "Need inspiration? Try one of these:" section for pre-generated prompt ideas.
5. **Deep Dive into Research:** After generation, explore the sources the AI used and find similar pages to expand your world-building and research.

---

## 🤝 Contributing (Join the Guild!)

I welcome fellow creators and developers to contribute to the Adventure Weaver! Whether it's bug fixes, new features, or documentation improvements, your contributions are highly valued.

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature-name`).
3. Make your changes.
4. Commit your changes (`git commit -m 'feat: Add amazing new feature'`).
5. Push to the branch (`git push origin feature/your-feature-name`).
6. Open a Pull Request.

Please ensure your code adheres to the existing style and passes linting/type-checking checks (`npm run lint`, `npm run typecheck`).

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE.md` file for details.

---

Happy Weaving, and may your stories be legendary! 🐉✨
