// joyy_dev - Projects Filter & Project Details Dialog
document.addEventListener('DOMContentLoaded', () => {
  const projectData = {
    localfixers: {
      title: 'LocalFixers',
      category: 'Services marketplace',
      description:
        'A Flutter service-booking application focused on the customer flow for discovering local services and moving toward a booking. The repository link below points to the project source.',
      stack: ['Flutter', 'Provider', 'Firebase'],
      url: 'https://github.com/Joyy-dev/localfixers',
      caseStudyUrl: 'localfixers.html'
    },
    workout: {
      title: 'Workout Tracker',
      category: 'Health & fitness',
      description:
        'A fitness app with profile information, workout history, distance and heartbeat-related UI, and daily, monthly, and yearly visual summaries.',
      stack: ['Flutter', 'Provider', 'Firebase', 'fl_chart'],
      url: 'https://github.com/Joyy-dev?tab=repositories',
      caseStudyUrl: 'workout-tracker.html'
    },
    tixora: {
      title: 'Tixora',
      category: 'Events & discovery',
      description:
        'An event-focused mobile app project with a dark visual direction and Firebase authentication and notification work.',
      stack: ['Flutter', 'Firebase Auth', 'FCM'],
      url: 'https://github.com/Joyy-dev?tab=repositories',
      caseStudyUrl: 'tixora.html'
    },
    taskify: {
      title: 'Taskify',
      category: 'Productivity',
      description:
        'A task-management app in progress, planned around task categories, priorities, due dates, theme preferences, and a maintainable Flutter structure.',
      stack: ['Flutter', 'GetX', 'GetStorage'],
      url: 'https://github.com/Joyy-dev?tab=repositories',
      caseStudyUrl: 'taskify.html'
    },
    'gs-analyzer': {
      title: 'GS Analyzer',
      category: 'UI / developer tools',
      description:
        'A Flutter dashboard UI for system-monitoring concepts, including CPU and memory summaries, process exploration, thermal sensor panels, and configurable theme accents.',
      stack: ['Flutter', 'Riverpod', 'ThemeExtension'],
      url: 'https://github.com/Joyy-dev?tab=repositories',
      caseStudyUrl: 'gs-analyzer.html'
    }
  };

  const filterButtons = [...document.querySelectorAll('.filter-btn')];
  const projectCards = [...document.querySelectorAll('.project-card')];
  const noResults = document.getElementById('noResults');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter || 'all';

        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        let visible = 0;
        projectCards.forEach((card) => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });

        if (noResults) {
          noResults.style.display = visible ? 'none' : 'block';
        }
      });
    });
  }

  const backdrop = document.getElementById('projectDialog');
  if (!backdrop) return;

  const closeButton = document.getElementById('dialogClose');
  const doneButton = document.getElementById('dialogDone');
  const dialogKicker = document.getElementById('dialogKicker');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogDescription = document.getElementById('dialogDescription');
  const dialogStack = document.getElementById('dialogStack');
  const dialogLink = document.getElementById('dialogLink');
  const dialogCaseStudy = document.getElementById('dialogCaseStudy');

  let lastFocused = null;

  const closeDialog = () => {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((button) => {
    button.addEventListener('click', () => {
      const project = projectData[button.dataset.openProject];
      if (!project) return;

      lastFocused = button;
      dialogKicker.textContent = project.category;
      dialogTitle.textContent = project.title;
      dialogDescription.textContent = project.description;

      dialogStack.replaceChildren(
        ...project.stack.map((label) => {
          const chip = document.createElement('span');
          chip.className = 'tech-tag';
          chip.textContent = label;
          return chip;
        })
      );

      dialogLink.href = project.url;
      if (dialogCaseStudy) {
        if (project.caseStudyUrl) {
          dialogCaseStudy.href = project.caseStudyUrl;
          dialogCaseStudy.hidden = false;
        } else {
          dialogCaseStudy.hidden = true;
        }
      }

      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeButton) closeButton.focus();
    });
  });

  if (closeButton) closeButton.addEventListener('click', closeDialog);
  if (doneButton) doneButton.addEventListener('click', closeDialog);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeDialog();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && backdrop.classList.contains('open')) {
      closeDialog();
    }
  });
});
