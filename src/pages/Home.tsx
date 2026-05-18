import { Link } from 'react-router-dom';
import { allAlgorithms } from '../data/algorithms';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-gradient">
          See the Machinery.
        </h1>
        <p className="text-xl md:text-2xl text-muted mb-12 leading-relaxed">
          An interactive, cinematic journey through the algorithms that power our digital world. Don't just memorize formulas. <strong className="text-white">Feel the intuition.</strong>
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-12">
        {allAlgorithms.map((algo, index) => (
          <motion.div
            key={algo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Link to={`/algorithm/${algo.id}`} className="block h-full group">
              <div className="bg-surface border border-surface/50 rounded-2xl p-8 h-full flex flex-col relative overflow-hidden transition-all duration-300 group-hover:glow-box group-hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-all duration-500"></div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors z-10">{algo.name}</h2>
                <p className="text-sm text-primary mb-4 font-mono z-10">{algo.tagline}</p>
                <p className="text-muted text-sm flex-1 z-10 line-clamp-3">{algo.problem.description}</p>

                <div className="mt-6 flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors z-10">
                  Enter Simulation
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
