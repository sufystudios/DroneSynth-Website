/* Lite YouTube embeds: the page shows a thumbnail and play button.
   The YouTube iframe (privacy-enhanced, youtube-nocookie.com) is created only when a visitor clicks.
   Without JavaScript the link still opens the video on YouTube. */
(function () {
    'use strict';

    document.addEventListener('click', function (event) {
        var link = event.target.closest ? event.target.closest('a.yt-lite') : null;
        if (!link) return;
        // Let Cmd/Ctrl/Shift-click open the normal watch page in a new tab.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        var id = link.getAttribute('data-yt');
        if (!id) return;

        var frame = document.createElement('iframe');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1';
        frame.title = link.getAttribute('data-title') || 'YouTube video';
        frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        frame.setAttribute('allowfullscreen', '');
        link.parentNode.replaceChild(frame, link);
    });
})();
