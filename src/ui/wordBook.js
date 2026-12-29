// Elementary English Word Book & 5-Question Listening/Meaning Quiz
import { ALL_WORDS, LEARNING_LEVELS, TOPICS, getWordsByTopic, lookupWord } from '../core/curriculum.js';
import { el, getOverlayRoot, shuffle } from '../core/utils.js';

export function openWordBookModal({ store, audio }) {
  let activeTab = 'cards'; // 'cards' | 'quiz'
  let activeTopic = 'all';
  let selectedWord = null;
  let lastRenderedTab = activeTab;
  let lastRenderedTopic = activeTopic;

  // Quiz state
  let quizQuestions = [];
  let quizIndex = 0;
  let quizCorrect = 0;
  let quizAnswered = false;
  let quizFinished = false;
  let quizReward = null;
  let quizAutoTimer = null;

  const modalAbort = new AbortController();

  const backdrop = el('div', {
    className: 'modal-backdrop',
    onClick: (e) => {
      if (e.target === backdrop) closeModal();
    },
  });

  const card = el('div', { className: 'modal-card wide wb-modal-card' });
  backdrop.appendChild(card);

  function closeModal() {
    clearTimeout(quizAutoTimer);
    quizAutoTimer = null;
    modalAbort.abort();
    audio.stopSpeech();
    backdrop.remove();
  }

  function speakQuizPromptIfNeeded(question) {
    if (!question || activeTab !== 'quiz' || modalAbort.signal.aborted) return;
    if (question.mode === 'listen') {
      audio.speak(question.target.word);
    }
  }

  function buildQuiz() {
    clearTimeout(quizAutoTimer);
    quizAutoTimer = null;
    const s = store.getState();
    const learnedPool = (s.learnedWords || []).map((item) => item.word).filter(Boolean);
    const basePool = [...new Set([...learnedPool, ...ALL_WORDS])];
    const pickedTargets = shuffle(basePool).slice(0, 5);

    quizQuestions = pickedTargets.map((targetWord, idx) => {
      const targetEntry = lookupWord(targetWord);
      const distractors = shuffle(ALL_WORDS.filter((w) => w !== targetWord))
        .slice(0, 3)
        .map((w) => lookupWord(w));
      const mode = idx % 2 === 0 ? 'listen' : 'meaning';
      return {
        target: targetEntry,
        options: shuffle([targetEntry, ...distractors]),
        mode,
        tries: 0,
      };
    });
    quizIndex = 0;
    quizCorrect = 0;
    quizAnswered = false;
    quizFinished = false;
    quizReward = null;
  }

  function renderCardsTab(bodyEl, state) {
    const words = getWordsByTopic(activeTopic, state.learnedWords || []);
    const topicStrip = el(
      'div',
      { className: 'wb-topic-row' },
      ...TOPICS.map((t) =>
        el(
          'button',
          {
            className: `wb-topic-chip ${activeTopic === t.id ? 'active' : ''}`,
            ariaLabel: t.label,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              activeTopic = t.id;
              render();
            },
          },
          el('span', {}, t.icon),
          el('span', {}, t.label)
        )
      )
    );

    if (words.length === 0) {
      const emptyBox = el(
        'div',
        { className: 'wb-cards-pane', style: { justifyContent: 'flex-start' } },
        topicStrip,
        el(
          'div',
          {
            className: 'wb-quiz-done',
            style: { marginTop: '12px' },
          },
          el('p', { style: { color: 'var(--ink-soft)', fontWeight: 800, margin: 0 } }, '게임을 한 판 플레이하거나 퀴즈를 풀면 배운 영어 단어가 여기에 모여요!')
        )
      );
      bodyEl.appendChild(emptyBox);
      return;
    }

    if (!selectedWord || !words.some((w) => w.word === selectedWord)) {
      selectedWord = words[0].word;
    }
    const spotlight = lookupWord(selectedWord);
    const stat = (state.wordStats && state.wordStats[spotlight.word]) || {};

    const spotlightCard = el(
      'div',
      { className: 'wb-spotlight' },
      el(
        'div',
        { className: 'wb-spot-head' },
        el('div', { className: 'wb-spot-emoji' }, spotlight.emoji || '📘'),
        el(
          'div',
          { className: 'wb-spot-info' },
          el(
            'div',
            { className: 'wb-spot-title-row' },
            el('strong', { className: 'wb-spot-word' }, spotlight.word),
            el('span', { className: 'wb-phonics-tag' }, spotlight.phonics),
            el('span', { className: 'wb-grade-tag' }, spotlight.grade),
            stat.mastered ? el('span', { className: 'wb-mastered-tag' }, '★ 마스터') : null
          ),
          state.koreanHints
            ? el('div', { className: 'wb-spot-ko' }, `${spotlight.ko} · ${spotlight.sentenceKo}`)
            : null,
          el('div', { className: 'wb-spot-sent' }, `“${spotlight.sentence}”`)
        )
      ),
      el(
        'div',
        { className: 'wb-spot-actions' },
        el(
          'button',
          {
            className: 'kid-btn mint wb-mini-btn',
            ariaLabel: `Listen ${spotlight.word}`,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              audio.speak(spotlight.word);
            },
          },
          '🔊 단어'
        ),
        el(
          'button',
          {
            className: 'kid-btn white wb-mini-btn',
            ariaLabel: `Listen slowly ${spotlight.word}`,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              audio.speakSlow(spotlight.word);
            },
          },
          '🐢 천천히'
        ),
        el(
          'button',
          {
            className: 'kid-btn yellow wb-mini-btn',
            ariaLabel: 'Listen example sentence',
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              audio.speak(spotlight.sentence);
            },
          },
          '💬 예문'
        )
      )
    );

    const gridWrap = el(
      'div',
      { className: 'wb-grid-wrap' },
      el(
        'div',
        { className: 'wb-grid' },
        ...words.map((entry) => {
          const s = (state.wordStats && state.wordStats[entry.word]) || {};
          const isSeen = Boolean(s.seen) || (state.learnedWords || []).some((lw) => lw.word === entry.word);
          return el(
            'button',
            {
              className: `wb-word-card ${selectedWord === entry.word ? 'selected' : ''} ${s.mastered ? 'mastered' : ''}`,
              ariaLabel: `${entry.word} ${entry.ko}`,
              onClick: () => {
                audio.unlock();
                audio.play('pop');
                selectedWord = entry.word;
                audio.speak(entry.word);
                render();
              },
            },
            s.mastered
              ? el('span', { className: 'wb-badge-star', title: 'Mastered' }, '★')
              : isSeen
                ? el('span', { className: 'wb-badge-seen', title: 'Learned' }, '✓')
                : null,
            el('span', { className: 'wb-card-emoji' }, entry.emoji || '📘'),
            el('strong', { className: 'wb-card-en' }, entry.word),
            state.koreanHints ? el('span', { className: 'wb-card-ko' }, entry.ko) : null
          );
        })
      )
    );

    const rightPane = el('div', { className: 'wb-cards-pane' }, topicStrip, gridWrap);
    const split = el('div', { className: 'wb-cards-split' }, spotlightCard, rightPane);
    bodyEl.appendChild(split);
  }

  function renderQuizTab(bodyEl, state) {
    if (quizQuestions.length === 0) buildQuiz();

    if (quizFinished) {
      const bonus = quizReward?.earnedStars || 1;
      bodyEl.append(
        el(
          'div',
          { className: 'wb-quiz-done' },
          el('div', { style: { fontSize: '2.3rem' } }, quizCorrect >= 4 ? '🏆' : '🌟'),
          el('h3', { style: { margin: '4px 0', fontFamily: 'var(--font-display)' } }, `퀴즈 완료! ${quizCorrect} / ${quizQuestions.length} 정답`),
          el(
            'p',
            { style: { margin: '4px 0 8px', fontWeight: 800, color: '#087F5B' } },
            `보너스 별 +${bonus}★ 획득! (선물 진행 ${quizReward?.giftStarsProgress ?? state.giftStarsProgress} / 5)`
          ),
          quizReward?.unlockedSticker
            ? el('p', { style: { color: '#D9480F', fontWeight: 800, margin: '2px 0 8px' } }, `🎁 새 스티커 "${quizReward.unlockedSticker.name}" 획득!`)
            : null,
          el(
            'div',
            { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '8px' } },
            el(
              'button',
              {
                className: 'kid-btn mint',
                onClick: () => {
                  audio.unlock();
                  audio.play('pop');
                  buildQuiz();
                  render();
                  speakQuizPromptIfNeeded(quizQuestions[0]);
                },
              },
              '↻ 새 퀴즈 풀기'
            ),
            el(
              'button',
              {
                className: 'kid-btn white',
                onClick: () => {
                  audio.unlock();
                  audio.play('pop');
                  clearTimeout(quizAutoTimer);
                  quizAutoTimer = null;
                  audio.stopSpeech();
                  activeTab = 'cards';
                  render();
                },
              },
              '📘 단어장 보기'
            )
          )
        )
      );
      return;
    }

    const q = quizQuestions[quizIndex];
    const promptText =
      q.mode === 'listen'
        ? '🔊 소리를 듣고 알맞은 영어 단어를 고르세요!'
        : `💡 뜻이 "${q.target.ko}"인 영어 단어는?`;

    const promptRow = el(
      'div',
      { className: 'wb-quiz-prompt' },
      el('div', { className: 'wb-quiz-progress' }, `문제 ${quizIndex + 1} / ${quizQuestions.length} · 맞힌 개수 ${quizCorrect}`),
      el('div', { className: 'wb-quiz-question' }, promptText),
      q.mode === 'listen'
        ? el(
            'div',
            { style: { display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' } },
            el(
              'button',
              {
                className: 'kid-btn purple wb-mini-btn',
                onClick: () => {
                  audio.unlock();
                  audio.play('pop');
                  audio.speak(q.target.word);
                },
              },
              '🔊 다시 듣기'
            ),
            el(
              'button',
              {
                className: 'kid-btn white wb-mini-btn',
                onClick: () => {
                  audio.unlock();
                  audio.play('pop');
                  audio.speakSlow(q.target.word);
                },
              },
              '🐢 천천히'
            )
          )
        : el(
            'div',
            { className: 'wb-meaning-hint' },
            `${q.target.grade} · 뜻에 맞는 영어 단어를 고르세요`
          )
    );

    const optionsGrid = el('div', { className: 'wb-quiz-options' });
    q.options.forEach((opt) => {
      const btn = el(
        'button',
        {
          className: 'wb-quiz-opt',
          ariaLabel: opt.word,
          onClick: () => {
            if (quizAnswered) return;
            audio.unlock();
            if (opt.word === q.target.word) {
              quizAnswered = true;
              if (q.tries === 0) quizCorrect += 1;
              btn.classList.add('correct');
              store.practiceWord(q.target.word, true, 'quiz');
              audio.play('success');
              audio.speak(`${q.target.word}! ${q.target.sentence}`);

              clearTimeout(quizAutoTimer);
              quizAutoTimer = setTimeout(() => {
                quizAutoTimer = null;
                if (activeTab !== 'quiz' || modalAbort.signal.aborted) return;
                quizIndex += 1;
                quizAnswered = false;
                if (quizIndex >= quizQuestions.length) {
                  quizFinished = true;
                  quizReward = store.addBonusStar(quizCorrect >= 4 ? 2 : 1);
                  audio.play('fanfare');
                }
                render();
                if (!quizFinished) {
                  speakQuizPromptIfNeeded(quizQuestions[quizIndex]);
                }
              }, 1250);
            } else {
              q.tries += 1;
              btn.classList.add('wrong');
              btn.disabled = true;
              audio.play('oops');
              if (q.mode === 'listen') {
                audio.speakSlow(q.target.word);
              }
            }
          },
        },
        q.mode === 'listen' ? el('span', { className: 'wb-opt-emoji' }, opt.emoji || '📘') : null,
        el('strong', { className: 'wb-opt-word' }, opt.word),
        state.koreanHints && q.mode === 'listen' ? el('span', { className: 'wb-opt-ko' }, opt.ko) : null
      );
      optionsGrid.appendChild(btn);
    });

    const split = el('div', { className: 'wb-quiz-split' }, promptRow, optionsGrid);
    bodyEl.appendChild(split);
  }

  function render() {
    const sameCardView = activeTab === 'cards' && lastRenderedTab === 'cards' && activeTopic === lastRenderedTopic;
    const prevGridScroll = sameCardView ? (card.querySelector('.wb-grid-wrap')?.scrollTop || 0) : 0;
    const prevTopicScroll = sameCardView ? (card.querySelector('.wb-topic-row')?.scrollLeft || 0) : 0;

    const state = store.getState();
    const learnedCount = (state.learnedWords || []).length;
    const masteredCount = Object.values(state.wordStats || {}).filter((s) => s.mastered).length;
    const levelLabel = LEARNING_LEVELS.find((l) => l.id === state.learningLevel)?.shortLabel || '초등 표준';

    card.innerHTML = '';

    const header = el(
      'div',
      { className: 'wb-header' },
      el(
        'div',
        { className: 'wb-title-wrap' },
        el('h2', { style: { margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(1rem, 2.8cqw, 1.3rem)' } }, '📖 영어 단어장'),
        el('span', { className: 'word-chip' }, `${levelLabel} · ${learnedCount}/${ALL_WORDS.length} · ★${masteredCount}`)
      ),
      el(
        'div',
        { className: 'wb-tabs' },
        el(
          'button',
          {
            className: `kid-btn ${activeTab === 'cards' ? 'purple' : 'white'} wb-tab-btn`,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              clearTimeout(quizAutoTimer);
              quizAutoTimer = null;
              audio.stopSpeech();
              activeTab = 'cards';
              render();
            },
          },
          '📘 카드'
        ),
        el(
          'button',
          {
            className: `kid-btn ${activeTab === 'quiz' ? 'mint' : 'white'} wb-tab-btn`,
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              clearTimeout(quizAutoTimer);
              quizAutoTimer = null;
              audio.stopSpeech();
              activeTab = 'quiz';
              buildQuiz();
              render();
              speakQuizPromptIfNeeded(quizQuestions[0]);
            },
          },
          '🎯 퀴즈'
        )
      ),
      el(
        'div',
        { style: { display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0 } },
        el(
          'button',
          {
            className: `kid-btn ${state.koreanHints ? 'yellow' : 'white'} wb-mini-btn`,
            ariaLabel: 'Toggle Korean meaning hints',
            onClick: () => {
              audio.unlock();
              audio.play('pop');
              store.toggleKoreanHints();
              render();
            },
          },
          `한글 뜻 ${state.koreanHints ? 'ON' : 'OFF'}`
        ),
        el(
          'button',
          {
            className: 'icon-btn',
            ariaLabel: 'Close word book',
            onClick: closeModal,
          },
          '✕'
        )
      )
    );

    const bodyEl = el('div', { className: 'wb-body-area' });
    if (activeTab === 'cards') {
      renderCardsTab(bodyEl, state);
    } else {
      renderQuizTab(bodyEl, state);
    }

    card.append(header, bodyEl);
    lastRenderedTab = activeTab;
    lastRenderedTopic = activeTopic;

    const nextGrid = card.querySelector('.wb-grid-wrap');
    if (nextGrid) nextGrid.scrollTop = prevGridScroll;
    const nextTopic = card.querySelector('.wb-topic-row');
    if (nextTopic) nextTopic.scrollLeft = prevTopicScroll;
  }

  render();
  (getOverlayRoot() || document.body).appendChild(backdrop);
}
