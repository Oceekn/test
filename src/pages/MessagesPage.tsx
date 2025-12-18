import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PlatformSwitcher from '../components/PlatformSwitcher'
import './MessagesPage.css'

const MessagesPage = () => {
  const [message, setMessage] = useState('')
  const [showPlatforms, setShowPlatforms] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="messages-page-wrapper dark">
      {/* 1. Global Navigation Sidebar (Slim) */}
      <nav className="global-nav-sidebar">
        <div className="nav-items-container">
          <button className="nav-item-button" aria-label="Dashboard" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined">grid_view</span>
          </button>
          <button className="nav-item-button" aria-label="Projects" onClick={() => navigate('/projects')}>
            <span className="material-symbols-outlined">folder</span>
          </button>
          <button className="nav-item-button active-nav-item" aria-label="Messages" onClick={() => navigate('/messages')}>
            <span className="material-symbols-outlined">chat_bubble</span>
          </button>
          <button className="nav-item-button" aria-label="Calendar" onClick={() => navigate('/calendar')}>
            <span className="material-symbols-outlined">calendar_month</span>
          </button>
        </div>
        <div className="nav-bottom-actions">
        <button className="nav-item-button" aria-label="Settings" onClick={() => navigate('/settings')}>
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div
            className="user-avatar-nav"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDALgdaFXa62X7fR7VJQnO7zsyaZE_Z8muHC1uM-Vf-zo8SEtmm_ftRJMdLDqmsK0x5ekbk53PFTMAtEH2Iup-yJuY2wWIsdaZGKxsES6fM0VRYbwpMoByfuFxjcjmObQqbQ23WheOhmcf-vxf46OtbDdxgrytwGGqZG5eNh-JyJx2pqsDS1s5cl8esORNhMi1GYEizKwxdgQfRZeIDjN1Va1WzNZY1AsoOqKO5btIu4Q7OQjNU-j56MVJ28e5Y4MY0jp7KQGhOfSrj")',
            }}
            onClick={() => navigate('/settings')}
          ></div>
        </div>
      </nav>

      {/* 2. Channel List Panel */}
      <aside className="channel-list-panel">
        <div className="channel-header">
          <button
            type="button"
            className="workspace-title-group"
            onClick={() => setShowPlatforms(true)}
          >
            <h2 className="workspace-title">Allora Workspace</h2>
            <span className="material-symbols-outlined expand-icon">expand_more</span>
          </button>
          <button className="edit-workspace-button">
            <span className="material-symbols-outlined">edit_square</span>
          </button>
        </div>
        <div className="search-section">
          <div className="search-input-group">
            <span className="material-symbols-outlined search-icon">search</span>
            <input className="search-input-field" placeholder="Find channels or users..." type="text" />
          </div>
        </div>
        <div className="channel-lists-scrollable">
          {/* Channels */}
          <div className="channels-section">
            <div className="section-header-group">
              <h3 className="section-header">Channels</h3>
              <span className="material-symbols-outlined add-icon-hover">add</span>
            </div>
            <div className="channel-items-list">
              <a className="channel-item" href="#">
                <span className="material-symbols-outlined">tag</span>
                <span className="channel-name">General</span>
              </a>
              <a className="channel-item active-channel-item" href="#">
                <span className="material-symbols-outlined active-tag">tag</span>
                <span className="channel-name">Project-Alpha</span>
              </a>
              <a className="channel-item" href="#">
                <span className="material-symbols-outlined">tag</span>
                <span className="channel-name">Design-Team</span>
              </a>
              <a className="channel-item" href="#">
                <span className="material-symbols-outlined">lock</span>
                <span className="channel-name">Managers-Only</span>
              </a>
            </div>
          </div>
          {/* Direct Messages */}
          <div className="direct-messages-section">
            <div className="section-header-group">
              <h3 className="section-header">Direct Messages</h3>
              <span className="material-symbols-outlined add-icon-hover">add</span>
            </div>
            <div className="dm-items-list">
              <a className="dm-item" href="#">
                <div className="dm-item-left">
                  <div className="dm-avatar orange-avatar">S</div>
                  <span className="dm-name">Sarah J.</span>
                </div>
                <span className="dm-badge">1</span>
              </a>
              <a className="dm-item" href="#">
                <div className="dm-item-left">
                  <div className="dm-avatar blue-avatar">D</div>
                  <span className="dm-name">David M.</span>
                </div>
                <span className="dm-online-indicator"></span>
              </a>
              <a className="dm-item" href="#">
                <div className="dm-item-left">
                  <div className="dm-avatar pink-avatar">E</div>
                  <span className="dm-name">Elena R.</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* 3. Chat Area (Center) */}
      <main className="chat-main-area">
        <header className="chat-header">
          <div className="chat-header-left">
            <div className="chat-title-row">
              <span className="material-symbols-outlined tag-icon">tag</span>
              <h1 className="chat-channel-title">Project-Alpha</h1>
              <span className="channel-tag">Q4 Deliverables</span>
            </div>
            <p className="channel-description">Discussion for Q4 roadmap, deadlines, and key deliverables.</p>
          </div>
          <div className="chat-header-right">
            <div className="participants-avatars">
              <div className="participant-avatar blue-participant">D</div>
              <div className="participant-avatar orange-participant">S</div>
              <div className="participant-avatar pink-participant">E</div>
              <div className="participant-avatar more-participants">+5</div>
            </div>
            <div className="header-divider"></div>
            <button className="header-action-button">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="header-action-button mobile-only">
              <span className="material-symbols-outlined">dock_to_left</span>
            </button>
          </div>
        </header>

        <div className="message-stream">
          {/* Date Separator */}
          <div className="date-separator">
            <div className="separator-line"></div>
            <span className="separator-text">Today</span>
            <div className="separator-line"></div>
          </div>

          {/* Message 1 */}
          <div className="message-group">
            <div className="message-avatar blue-avatar-large">D</div>
            <div className="message-content">
              <div className="message-header">
                <span className="message-author">David M.</span>
                <span className="message-time">10:42 AM</span>
              </div>
              <div className="message-text">
                <p>Hey team! I've just uploaded the updated roadmap for Q4. Please review the timeline for the mobile app launch.</p>
              </div>
              {/* File Attachment */}
              <div className="file-attachment">
                <div className="file-icon-wrapper">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <div className="file-info">
                  <span className="file-name">roadmap_v2.pdf</span>
                  <span className="file-size">2.4 MB</span>
                </div>
                <button className="file-download-button">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="message-actions">
              <button className="action-button" title="Add reaction">
                <span className="material-symbols-outlined">add_reaction</span>
              </button>
              <button className="action-button" title="Reply in thread">
                <span className="material-symbols-outlined">forum</span>
              </button>
              <button className="action-button" title="More">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
          </div>

          {/* Message 2 */}
          <div className="message-group">
            <div className="message-avatar pink-avatar-large">E</div>
            <div className="message-content">
              <div className="message-header">
                <span className="message-author">Elena R.</span>
                <span className="message-time">10:45 AM</span>
              </div>
              <div className="message-text">
                <p>Thanks <span className="mention">@David M.</span>! Taking a look now. 👀</p>
                <p className="message-paragraph">I noticed the deadline for <span className="mention">@UI-Kit-Update</span> is slightly tight. Can we discuss this?</p>
              </div>
              {/* Reactions */}
              <div className="message-reactions">
                <button className="reaction-button">
                  <span>👍</span>
                  <span className="reaction-count">1</span>
                </button>
              </div>
            </div>
          </div>

          {/* Message 3 (Consecutive) */}
          <div className="message-group consecutive-message">
            <div className="message-avatar-spacer"></div>
            <div className="message-content">
              <div className="message-text">
                <p>Also, are we still meeting at 2 PM?</p>
              </div>
            </div>
          </div>

          {/* Message 4 (System/Thread) */}
          <div className="thread-indicator">
            <div className="thread-icon-wrapper">
              <span className="material-symbols-outlined">subdirectory_arrow_right</span>
            </div>
            <div className="thread-info">
              <div className="thread-avatars">
                <div className="thread-avatar-small pink-thread"></div>
                <div className="thread-avatar-small blue-thread"></div>
              </div>
              <span className="thread-link">2 replies</span>
              <span className="thread-time">Last reply today at 10:50 AM</span>
            </div>
          </div>

          {/* Message 5 (Me) */}
          <div className="message-group my-message">
            <div className="message-avatar my-avatar" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA01-ESFG5TXAWPOvWnXihICtemPnqPSl9R2IEQywmmRzCYMn7j3PhUs-3j8HZgL1Sq-4o4SNTqTywcKCKme5EFrH9-XRPop9Bs8TYMP-1LqGPUXEDhHqufhPBu6obM4KDaFC6A554ptlm58073W8lRS6-ljhx8w2znrQ9b1IGPdGPnwm9z85EPV2yRHyd6eg8bKP2_VjqQyeX6WYHBPyTNdzCe-lna0ewW2OrEvfP0QW0qBM5U2Lu6av2paltMxwZnkGAF1SORHXcP")' }}></div>
            <div className="message-content">
              <div className="message-header">
                <span className="message-author">You</span>
                <span className="message-time">11:02 AM</span>
              </div>
              <div className="message-text">
                <p>Yes, the meeting is still on. I'll bring the new mockups.</p>
              </div>
            </div>
            <div className="message-actions my-message-actions">
              <button className="action-button" title="Edit">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="action-button" title="Delete">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="input-area-container">
          <div className="message-input-box">
            {/* Toolbar */}
            <div className="input-toolbar">
              <button className="toolbar-button">
                <span className="material-symbols-outlined">format_bold</span>
              </button>
              <button className="toolbar-button">
                <span className="material-symbols-outlined">format_italic</span>
              </button>
              <button className="toolbar-button">
                <span className="material-symbols-outlined">format_strikethrough</span>
              </button>
              <div className="toolbar-divider"></div>
              <button className="toolbar-button">
                <span className="material-symbols-outlined">link</span>
              </button>
              <button className="toolbar-button">
                <span className="material-symbols-outlined">format_list_bulleted</span>
              </button>
            </div>
            {/* Textarea */}
            <textarea
              className="message-textarea"
              placeholder="Message #Project-Alpha..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
            {/* Bottom Tools */}
            <div className="input-bottom-tools">
              <div className="input-tools-left">
                <button className="input-tool-button">
                  <span className="material-symbols-outlined">add_circle</span>
                </button>
                <button className="input-tool-button">
                  <span className="material-symbols-outlined">sentiment_satisfied</span>
                </button>
                <button className="input-tool-button">
                  <span className="material-symbols-outlined">alternate_email</span>
                </button>
              </div>
              <button className="send-button">
                <span>Send</span>
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Context Sidebar (Right) */}
      <aside className="context-sidebar">
        {/* Tabs */}
        <div className="sidebar-tabs">
          <button className="sidebar-tab active-tab">Pinned</button>
          <button className="sidebar-tab">Files</button>
          <button className="sidebar-tab">Tasks</button>
        </div>
        {/* Content */}
        <div className="sidebar-content-scrollable">
          <h3 className="sidebar-section-title">Pinned Items</h3>
          {/* Pinned Card 1 */}
          <div className="pinned-card">
            <div className="pinned-header">
              <div className="pinned-avatar orange-avatar-small">S</div>
              <span className="pinned-author">Sarah J.</span>
              <span className="pinned-time">Yesterday</span>
            </div>
            <p className="pinned-text">⚠️ Important: The final review deadline has been moved to <span className="pinned-highlight">Friday 5pm</span>. Please prioritize this.</p>
            <div className="pinned-footer">
              <span className="pinned-meta">
                <span className="material-symbols-outlined">keep</span>
                Pinned by You
              </span>
              <button className="pinned-action-button">
                <span className="material-symbols-outlined">open_in_new</span>
              </button>
            </div>
          </div>
          {/* Pinned Card 2 */}
          <div className="pinned-card">
            <div className="pinned-header">
              <div className="pinned-avatar blue-avatar-small">D</div>
              <span className="pinned-author">David M.</span>
              <span className="pinned-time">Oct 24</span>
            </div>
            <p className="pinned-text">Meeting link for the daily standup: <a className="pinned-link" href="#">zoom.us/j/992...</a></p>
          </div>
          <div className="sidebar-divider"></div>
          <h3 className="sidebar-section-title">Recent Files</h3>
          {/* File Item */}
          <div className="file-item">
            <div className="file-icon-wrapper-small indigo-file">
              <span className="material-symbols-outlined">image</span>
            </div>
            <div className="file-details">
              <p className="file-name-text">logo_v4_final.png</p>
              <p className="file-shared-by">Shared by Elena R.</p>
            </div>
            <button className="file-more-button">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          {/* File Item */}
          <div className="file-item">
            <div className="file-icon-wrapper-small green-file">
              <span className="material-symbols-outlined">description</span>
            </div>
            <div className="file-details">
              <p className="file-name-text">Project_Specs.docx</p>
              <p className="file-shared-by">Shared by David M.</p>
            </div>
            <button className="file-more-button">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </div>
        {/* Collapse Toggle */}
        <button className="collapse-toggle-button">
          <span className="material-symbols-outlined">keyboard_double_arrow_right</span>
        </button>
      </aside>
      {showPlatforms && <PlatformSwitcher onClose={() => setShowPlatforms(false)} />}
    </div>
  )
}

export default MessagesPage
