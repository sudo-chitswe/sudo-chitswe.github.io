import type { ThemeId } from '@/types/portfolio';

export interface SeasonalRangeRule {
  id: string;
  theme: ThemeId;
  eventName: string;
  startMonth: number; // 1-12
  startDay: number;   // 1-31
  endMonth: number;   // 1-12
  endDay: number;     // 1-31
}

export interface SeasonalResolution {
  theme: ThemeId;
  eventName: string | null;
}

export const DEFAULT_EVERYDAY_THEME: ThemeId = 'modern';

/**
 * Fixed calendar ranges for seasonal/holiday events (supports cross-month spans
 * within a year; checked top-to-bottom).
 */
export const SEASONAL_RANGE_RULES: SeasonalRangeRule[] = [
  {
    id: 'christmas',
    theme: 'christmas',
    eventName: 'Christmas & Holiday Season',
    startMonth: 12,
    startDay: 1,
    endMonth: 12,
    endDay: 31,
  },
  {
    id: 'halloween',
    theme: 'halloween',
    eventName: 'Halloween Spooky Season',
    startMonth: 10,
    startDay: 24,
    endMonth: 11,
    endDay: 1,
  },
  {
    id: 'april-fools',
    theme: 'soviet',
    eventName: "April Fools' Takeover",
    startMonth: 4,
    startDay: 1,
    endMonth: 4,
    endDay: 2,
  },
  {
    id: 'y2k-new-year',
    theme: 'retro',
    eventName: 'Y2K / New Year Retro Week',
    startMonth: 1,
    startDay: 1,
    endMonth: 1,
    endDay: 5,
  },
  {
    id: 'programmers-day',
    theme: 'retro',
    eventName: "Programmer's Day (256th Day)",
    startMonth: 9,
    startDay: 12,
    endMonth: 9,
    endDay: 14,
  },
  {
    id: 'makers-day',
    theme: 'brutalism',
    eventName: "Workers' & Makers' Weekend",
    startMonth: 5,
    startDay: 1,
    endMonth: 5,
    endDay: 3,
  },
];

function isWithinMonthDayRange(
  month: number,
  day: number,
  startMonth: number,
  startDay: number,
  endMonth: number,
  endDay: number
): boolean {
  const current = month * 100 + day;
  const start = startMonth * 100 + startDay;
  const end = endMonth * 100 + endDay;

  if (start <= end) {
    return current >= start && current <= end;
  }
  return current >= start || current <= end;
}

/**
 * Returns true if the given local date falls on Black Friday through Cyber Monday
 * (Friday through Sunday/Monday following the 4th Thursday of November, capped
 * within November so Dec 1 transitions cleanly to the Christmas season).
 */
export function isCyberWeekend(date: Date): boolean {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month !== 11) return false;

  const novFirstDayOfWeek = new Date(year, 10, 1).getDay(); // 0=Sun..4=Thu
  const firstThursday = 1 + ((4 - novFirstDayOfWeek + 7) % 7);
  const fourthThursday = firstThursday + 21;
  const blackFriday = fourthThursday + 1;
  const cyberMonday = fourthThursday + 4;

  return day >= blackFriday && day <= Math.min(cyberMonday, 30);
}

/**
 * Resolves which portfolio theme should be active for a given calendar date.
 */
export function getSeasonalTheme(date: Date = new Date()): SeasonalResolution {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (const rule of SEASONAL_RANGE_RULES) {
    if (isWithinMonthDayRange(month, day, rule.startMonth, rule.startDay, rule.endMonth, rule.endDay)) {
      return {
        theme: rule.theme,
        eventName: rule.eventName,
      };
    }
  }

  if (isCyberWeekend(date)) {
    return {
      theme: 'brutalism',
      eventName: 'Black Friday – Cyber Weekend',
    };
  }

  return {
    theme: DEFAULT_EVERYDAY_THEME,
    eventName: null,
  };
}

/**
 * Parses an optional `?date=YYYY-MM-DD` query string parameter into a local Date
 * for testing/previewing seasonal themes without modifying the system clock.
 */
export function parsePreviewDate(search: string): Date | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('date');
    if (!raw) return null;

    const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const parsed = new Date(year, month - 1, day);

    if (
      parsed.getFullYear() !== year ||
      parsed.getMonth() !== month - 1 ||
      parsed.getDate() !== day
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

/**
 * Generates the synchronous `<head>` pre-hydration script so the initial
 * `data-portfolio-theme` CSS attribute matches `PortfolioThemeProvider` with zero flash.
 */
export function getPreHydrationThemeScript(): string {
  const rulesJson = JSON.stringify(
    SEASONAL_RANGE_RULES.map((r) => ({
      t: r.theme,
      sm: r.startMonth,
      sd: r.startDay,
      em: r.endMonth,
      ed: r.endDay,
    }))
  );

  return `
    (function() {
      try {
        var search = window.location.search;
        var valid = ['modern', 'brutalism', 'retro', 'soviet', 'halloween', 'christmas'];
        var rangeRules = ${rulesJson};

        function getParam(name) {
          var m = search.match(new RegExp('[?&]' + name + '=([^&]+)'));
          return m ? decodeURIComponent(m[1]) : null;
        }

        function resolveDate() {
          var raw = getParam('date');
          if (raw) {
            var dm = raw.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);
            if (dm) {
              var y = Number(dm[1]), m = Number(dm[2]), d = Number(dm[3]);
              var dt = new Date(y, m - 1, d);
              if (dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d) {
                return dt;
              }
            }
          }
          return new Date();
        }

        function resolveSeasonal(dt) {
          var month = dt.getMonth() + 1;
          var day = dt.getDate();
          var cur = month * 100 + day;
          for (var i = 0; i < rangeRules.length; i++) {
            var r = rangeRules[i];
            var start = r.sm * 100 + r.sd;
            var end = r.em * 100 + r.ed;
            var matched = start <= end ? (cur >= start && cur <= end) : (cur >= start || cur <= end);
            if (matched) return r.t;
          }
          if (month === 11) {
            var nov1 = new Date(dt.getFullYear(), 10, 1).getDay();
            var firstThu = 1 + ((4 - nov1 + 7) % 7);
            var fourthThu = firstThu + 21;
            if (day >= fourthThu + 1 && day <= Math.min(fourthThu + 4, 30)) {
              return 'brutalism';
            }
          }
          return '${DEFAULT_EVERYDAY_THEME}';
        }

        var tsParam = getParam('ts');
        var showSwitcher = false;
        if (tsParam === 'true' || tsParam === '1') {
          showSwitcher = true;
          try { sessionStorage.setItem('portfolio-theme-switcher-visible', 'true'); } catch (e) {}
        } else if (tsParam === 'false' || tsParam === '0') {
          showSwitcher = false;
          try { sessionStorage.setItem('portfolio-theme-switcher-visible', 'false'); } catch (e) {}
        } else {
          try { showSwitcher = sessionStorage.getItem('portfolio-theme-switcher-visible') === 'true'; } catch (e) {}
        }

        var themeParam = getParam('theme');
        var theme = null;
        if (themeParam && valid.indexOf(themeParam) !== -1) {
          theme = themeParam;
        } else if (themeParam === 'random') {
          theme = valid[Math.floor(Math.random() * valid.length)];
        } else if (themeParam === 'seasonal') {
          theme = resolveSeasonal(resolveDate());
        } else if (showSwitcher) {
          var savedMode = localStorage.getItem('portfolio-theme-mode');
          var savedTheme = localStorage.getItem('portfolio-theme');
          if (savedMode === 'manual' && savedTheme && valid.indexOf(savedTheme) !== -1) {
            theme = savedTheme;
          } else if (savedMode === 'random') {
            theme = valid[Math.floor(Math.random() * valid.length)];
          } else {
            theme = resolveSeasonal(resolveDate());
          }
        } else {
          theme = resolveSeasonal(resolveDate());
        }

        if (theme) {
          document.documentElement.setAttribute('data-portfolio-theme', theme);
        }
      } catch (e) {}
    })();
  `;
}
