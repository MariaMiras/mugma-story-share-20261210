/* Filename utilities shared by the standalone web and mobile builds. */
(() => {
  const clean = value => {
    const result = String(value || '').normalize('NFC')
      .replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g, '')
      .trim().slice(0, 180).replace(/[. ]+$/g, '') || 'Untitled Story';
    return /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(result) ? '_' + result : result;
  };
  function storyTitle(mode) {
    const stories = typeof getStories === 'function' ? getStories() : [];
    if (mode === 'export') {
      const id = document.getElementById('v39Story')?.value;
      const selected = stories.find(story => String(story.id) === id);
      if (selected?.title) return selected.title;
    }
    if (mode === 'chapter') {
      const chapterStory = document.getElementById('mugmaStoryName')?.value.trim();
      if (typeof activeStory !== 'undefined' && activeStory) {
        const linked = stories.find(story => story.id === activeStory);
        if (linked?.title) return linked.title;
      }
      if (chapterStory) return chapterStory;
    }
    if (typeof currentStoryId !== 'undefined' && currentStoryId) {
      const current = stories.find(story => story.id === currentStoryId);
      if (current?.title) return current.title;
    }
    return document.getElementById('storyTitle')?.value.trim() || 'Untitled Story';
  }
  function base(title, chapter) {
    const story = clean(title);
    return chapter ? clean(story + ' - ' + chapter) : story;
  }
  function ask(title, extension, chapter) {
    const ext = extension.toLowerCase().replace(/^\./, '');
    const suggested = base(title, chapter);
    const input = window.prompt('File name (without the .' + ext + ' extension):', suggested);
    if (input === null) return null;
    const withoutExtension = input.replace(new RegExp('\\.' + ext + '$', 'i'), '');
    return clean(withoutExtension) + '.' + ext;
  }
  window.mugmaExportNames = { clean, storyTitle, base, ask };
})();