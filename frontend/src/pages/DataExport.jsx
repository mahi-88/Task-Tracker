import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const DataExport = () => {
  const navigate = useNavigate();
  const [selectedFormat, setSelectedFormat] = useState('json');
  const [includeCompleted, setIncludeCompleted] = useState(true);
  const [includePending, setIncludePending] = useState(true);
  const [includeInProgress, setIncludeInProgress] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      y: -5,
      transition: { duration: 0.2 }
    }
  };

  const buttonVariants = {
    idle: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 }
  };

  const exportFormats = [
    {
      id: 'json',
      name: 'JSON',
      description: 'JavaScript Object Notation - Perfect for developers and data analysis',
      icon: '{ }',
      color: 'from-blue-500 to-indigo-500',
      fileExtension: '.json'
    },
    {
      id: 'csv',
      name: 'CSV',
      description: 'Comma-Separated Values - Great for spreadsheets and Excel',
      icon: '📊',
      color: 'from-emerald-500 to-teal-500',
      fileExtension: '.csv'
    },
    {
      id: 'xml',
      name: 'XML',
      description: 'Extensible Markup Language - Ideal for enterprise systems',
      icon: '</>',
      color: 'from-purple-500 to-pink-500',
      fileExtension: '.xml'
    },
    {
      id: 'txt',
      name: 'Plain Text',
      description: 'Human-readable text format with task summaries',
      icon: '📝',
      color: 'from-orange-500 to-red-500',
      fileExtension: '.txt'
    }
  ];

  const handleExport = async () => {
    setIsExporting(true);

    // Simulate export process
    setTimeout(() => {
      // Generate sample data based on selections
      const sampleData = generateSampleData();
      const blob = generateFileBlob(sampleData, selectedFormat);
      const url = URL.createObjectURL(blob);

      // Create download link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `taskflow-export-${new Date().toISOString().split('T')[0]}${exportFormats.find(f => f.id === selectedFormat)?.fileExtension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setIsExporting(false);
      setExportComplete(true);

      // Reset after showing success
      setTimeout(() => {
        setExportComplete(false);
      }, 3000);
    }, 2000);
  };

  const generateSampleData = () => {
    const tasks = [];

    if (includeCompleted) {
      tasks.push(
        { id: 1, title: 'Design landing page', description: 'Create modern UI components', status: 'completed', priority: 'high', createdAt: '2025-01-15', completedAt: '2025-01-20' },
        { id: 2, title: 'Update documentation', description: 'Write API documentation', status: 'completed', priority: 'medium', createdAt: '2025-01-10', completedAt: '2025-01-18' }
      );
    }

    if (includeInProgress) {
      tasks.push(
        { id: 3, title: 'Fix authentication bug', description: 'Resolve login redirect issue', status: 'in-progress', priority: 'high', createdAt: '2025-01-22', completedAt: null },
        { id: 4, title: 'Implement dark mode', description: 'Add theme switching functionality', status: 'in-progress', priority: 'medium', createdAt: '2025-01-20', completedAt: null }
      );
    }

    if (includePending) {
      tasks.push(
        { id: 5, title: 'Setup CI/CD pipeline', description: 'Configure automated deployment', status: 'pending', priority: 'medium', createdAt: '2025-01-25', completedAt: null },
        { id: 6, title: 'User feedback analysis', description: 'Review beta testing feedback', status: 'pending', priority: 'low', createdAt: '2025-01-23', completedAt: null }
      );
    }

    return { tasks, exportDate: new Date().toISOString(), totalTasks: tasks.length };
  };

  const generateFileBlob = (data, format) => {
    let content = '';
    let mimeType = '';

    switch (format) {
      case 'json':
        content = JSON.stringify(data, null, 2);
        mimeType = 'application/json';
        break;
      case 'csv':
        content = 'ID,Title,Description,Status,Priority,Created Date,Completed Date\n' +
          data.tasks.map(task =>
            `"${task.id}","${task.title}","${task.description}","${task.status}","${task.priority}","${task.createdAt}","${task.completedAt || ''}"`
          ).join('\n');
        mimeType = 'text/csv';
        break;
      case 'xml':
        content = `<?xml version="1.0" encoding="UTF-8"?>
<TaskFlowExport>
  <ExportDate>${data.exportDate}</ExportDate>
  <TotalTasks>${data.totalTasks}</TotalTasks>
  <Tasks>
    ${data.tasks.map(task => `
    <Task>
      <ID>${task.id}</ID>
      <Title>${task.title}</Title>
      <Description>${task.description}</Description>
      <Status>${task.status}</Status>
      <Priority>${task.priority}</Priority>
      <CreatedDate>${task.createdAt}</CreatedDate>
      ${task.completedAt ? `<CompletedDate>${task.completedAt}</CompletedDate>` : ''}
    </Task>`).join('')}
  </Tasks>
</TaskFlowExport>`;
        mimeType = 'application/xml';
        break;
      case 'txt':
        content = `TaskFlow Data Export
Generated on: ${new Date().toLocaleString()}
Total Tasks: ${data.totalTasks}

${data.tasks.map(task => `
Task #${task.id}: ${task.title}
Description: ${task.description}
Status: ${task.status}
Priority: ${task.priority}
Created: ${task.createdAt}
${task.completedAt ? `Completed: ${task.completedAt}` : ''}
---`).join('\n')}

End of Export`;
        mimeType = 'text/plain';
        break;
      default:
        content = JSON.stringify(data, null, 2);
        mimeType = 'application/json';
    }

    return new Blob([content], { type: mimeType });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Animated background */}
      <motion.div
        className="fixed inset-0 opacity-3"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        style={{
          backgroundImage: "radial-gradient(circle at 30% 70%, #6366f1 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }}
      />

      <motion.nav
        className="bg-white/90 backdrop-blur-lg shadow-xl border-b border-white/20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
            >
              <motion.h1
                className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
                onClick={() => navigate('/dashboard')}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundSize: "200% 200%"
                }}
              >
                TaskFlow
              </motion.h1>
            </motion.div>
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={() => navigate('/help-center')}
                className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Back to Help Center
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            💾
          </motion.div>
          <motion.h1
            className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            Data Export & Backup
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Export your tasks in multiple formats, create backups, and keep your data safe and accessible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Export Options */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Choose Export Format
            </motion.h2>

            <div className="space-y-4">
              {exportFormats.map((format, index) => (
                <motion.div
                  key={format.id}
                  className={`bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border-2 transition-all duration-300 cursor-pointer ${
                    selectedFormat === format.id
                      ? 'border-indigo-500 shadow-indigo-200'
                      : 'border-white/20 hover:shadow-2xl'
                  }`}
                  variants={cardVariants}
                  whileHover={{ scale: 1.02, y: -2 }}
                  onClick={() => setSelectedFormat(format.id)}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${format.color} rounded-2xl flex items-center justify-center text-2xl mr-6 flex-shrink-0 ${
                        selectedFormat === format.id ? 'scale-110' : ''
                      }`}
                      animate={{
                        rotate: selectedFormat === format.id ? [0, 5, -5, 0] : 0,
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: selectedFormat === format.id ? Infinity : 0,
                        repeatDelay: 2
                      }}
                    >
                      {format.icon}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{format.name}</h3>
                        <span className="text-sm text-gray-500 font-mono">{format.fileExtension}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{format.description}</p>
                    </div>
                    <motion.div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedFormat === format.id
                          ? 'border-indigo-500 bg-indigo-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedFormat === format.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 bg-white rounded-full"
                        />
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Export Settings */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Export Settings</h3>

              <div className="space-y-4">
                <motion.div
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✅</span>
                    <div>
                      <h4 className="font-semibold text-gray-800">Completed Tasks</h4>
                      <p className="text-sm text-gray-600">Include finished tasks in export</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIncludeCompleted(!includeCompleted)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      includeCompleted ? 'border-green-500 bg-green-500' : 'border-gray-300'
                    }`}
                    whileTap={{ scale: 0.9 }}
                  >
                    {includeCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 bg-white rounded-full"
                      />
                    )}
                  </motion.button>
                </motion.div>

                <motion.div
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🔄</span>
                    <div>
                      <h4 className="font-semibold text-gray-800">In Progress Tasks</h4>
                      <p className="text-sm text-gray-600">Include currently active tasks</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIncludeInProgress(!includeInProgress)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      includeInProgress ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}
                    whileTap={{ scale: 0.9 }}
                  >
                    {includeInProgress && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 bg-white rounded-full"
                      />
                    )}
                  </motion.button>
                </motion.div>

                <motion.div
                  className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">⏳</span>
                    <div>
                      <h4 className="font-semibold text-gray-800">Pending Tasks</h4>
                      <p className="text-sm text-gray-600">Include tasks waiting to be started</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIncludePending(!includePending)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      includePending ? 'border-amber-500 bg-amber-500' : 'border-gray-300'
                    }`}
                    whileTap={{ scale: 0.9 }}
                  >
                    {includePending && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 bg-white rounded-full"
                      />
                    )}
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>

            {/* Export Button */}
            <motion.div
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {!exportComplete ? (
                <>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Export</h3>
                  <p className="text-gray-600 mb-6">
                    Your data will be downloaded as a {exportFormats.find(f => f.id === selectedFormat)?.name} file.
                  </p>
                  <motion.button
                    onClick={handleExport}
                    disabled={isExporting || (!includeCompleted && !includeInProgress && !includePending)}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    variants={buttonVariants}
                    whileHover={!isExporting ? "hover" : {}}
                    whileTap={!isExporting ? "tap" : {}}
                  >
                    {isExporting ? (
                      <div className="flex items-center justify-center">
                        <motion.div
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Preparing Export...
                      </div>
                    ) : (
                      `Export Data as ${exportFormats.find(f => f.id === selectedFormat)?.name}`
                    )}
                  </motion.button>
                  {(!includeCompleted && !includeInProgress && !includePending) && (
                    <p className="text-red-500 text-sm mt-2 text-center">Please select at least one task type to export</p>
                  )}
                </>
              ) : (
                <motion.div
                  className="text-center py-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    ✅
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Export Complete!</h3>
                  <p className="text-gray-600 mb-4">
                    Your data has been successfully exported and downloaded.
                  </p>
                  <motion.button
                    onClick={() => setExportComplete(false)}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Export Again
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Data Privacy Info */}
        <motion.div
          className="mt-16 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.h3
            className="text-2xl font-bold text-center text-gray-800 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            Data Privacy & Security
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                🔒
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Local Storage</h4>
              <p className="text-gray-600 text-sm">All your data stays on your device. We never store your tasks on external servers.</p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                📁
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Multiple Formats</h4>
              <p className="text-gray-600 text-sm">Export in JSON, CSV, XML, or plain text formats to suit your needs.</p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                🔄
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Easy Import</h4>
              <p className="text-gray-600 text-sm">Re-import your exported data anytime to restore or merge tasks.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DataExport;
