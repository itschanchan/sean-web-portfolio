import { useState } from 'react'

export default function FolderModal({ docName = 'Resume', pdfUrl }) {
  const [isOpen, setIsOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const color = '#e4bd69'
  const folderBackColor = '#d0a85e'
  const paper1 = '#f2f0ed'
  const paper2 = '#f5f4f0'
  const paper3 = '#ffffff'

  const toggleFolder = () => setIsOpen((prev) => !prev)
  const openModal = (e) => {
    e.stopPropagation()
    setModalOpen(true)
  }
  const closeModal = () => setModalOpen(false)

  return (
    <>
      <div
        className="folder-wrapper w-24 h-24 flex items-center justify-center cursor-pointer"
        style={{ transform: 'scale(3)', transformOrigin: 'center' }}
        onClick={toggleFolder}
      >
        <div
          className={`folder relative w-full h-full ${isOpen ? 'open' : ''}`}
          style={{
            '--folder-color': color,
            '--folder-back-color': folderBackColor,
            '--paper-1': paper1,
            '--paper-2': paper2,
            '--paper-3': paper3,
          }}
        >
          <div className="folder__back absolute inset-0">
            <div className="paper absolute inset-0 bg-white rounded-lg border border-border" />
            <div className="paper absolute inset-0 bg-white rounded-lg border border-border" />
            <div
              className="paper folder-doc-trigger absolute inset-0 bg-white rounded-lg flex flex-col items-center justify-center cursor-pointer border border-border"
              onClick={openModal}
            >
              <div className="text-center pointer-events-none">
                <span className="block text-[6px] uppercase text-text/50 mb-1">
                  Click to open
                </span>
                <span className="block text-[8px] font-bold uppercase text-text-h">
                  {docName}
                </span>
              </div>
            </div>
            <div className="folder__front absolute inset-0 rounded-lg border border-border" />
            <div
              className="folder__front right absolute inset-0 rounded-lg border border-border"
            />
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-bg rounded-lg border border-border shadow-lg w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h1 className="text-lg font-bold text-text-h">{docName}</h1>
              <button onClick={closeModal} className="text-text/50 hover:text-text">
                ✕
              </button>
            </div>
            <div className="p-0 flex-grow overflow-hidden">
              {pdfUrl && (
                <iframe
                  src={pdfUrl}
                  className="w-full h-full"
                  frameBorder="0"
                  title={docName}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
