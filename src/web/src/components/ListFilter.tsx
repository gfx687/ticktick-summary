import { useState } from 'react';

import type { ListFilterGroup } from '../lib/taskFilters';

interface ListFilterProps {
  groups: ListFilterGroup[];
  selectedLists: string[];
  onChange: (selectedLists: string[]) => void;
}

export function ListFilter({ groups, selectedLists, onChange }: ListFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const options = groups.flatMap((group) => group.options);

  if (options.length === 0) {
    return null;
  }

  const selectedListSet = new Set(selectedLists);
  const isFiltering = selectedLists.length > 0;
  const areAllListsSelected = options.every((option) => selectedListSet.has(option.key));

  function toggleList(listKey: string) {
    if (selectedListSet.has(listKey)) {
      onChange(selectedLists.filter((selectedList) => selectedList !== listKey));
      return;
    }

    onChange([...selectedLists, listKey]);
  }

  function toggleGroup(group: ListFilterGroup) {
    const groupKeys = group.options.map((option) => option.key);
    const isGroupSelected = groupKeys.every((listKey) => selectedListSet.has(listKey));

    if (isGroupSelected) {
      onChange(selectedLists.filter((selectedList) => !groupKeys.includes(selectedList)));
      return;
    }

    onChange([...new Set([...selectedLists, ...groupKeys])]);
  }

  return (
    <section aria-labelledby="list-filter-title" className="rounded-lg border border-stone-200 bg-white">
      <button
        type="button"
        className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-stone-50 focus:outline-none"
        aria-expanded={isExpanded}
        aria-controls="list-filter-options"
        onClick={() => setIsExpanded((currentValue) => !currentValue)}
      >
        <span className="text-sm font-semibold text-stone-600" aria-hidden="true">
          {isExpanded ? '−' : '+'}
        </span>
        <span id="list-filter-title" className="text-base font-semibold text-stone-950">
          Lists
        </span>
        <span className="text-sm text-stone-600">
          {selectedLists.length.toLocaleString()}/{options.length.toLocaleString()} selected
        </span>
      </button>

      {isExpanded ? (
        <div className="border-t border-stone-200 px-6 py-4">
          <div className="mb-3 flex justify-end gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={areAllListsSelected}
              onClick={() => onChange(options.map((option) => option.key))}
            >
              Select all
            </button>
            {isFiltering ? (
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                onClick={() => onChange([])}
              >
                Clear
              </button>
            ) : null}
          </div>

          <div id="list-filter-options" className="flex flex-col gap-5">
            {groups.map((group) => (
              <div key={group.folderName}>
                <div className="mb-2 flex items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-emerald-700"
                      checked={group.options.every((option) => selectedListSet.has(option.key))}
                      onChange={() => toggleGroup(group)}
                    />
                    <span className="text-sm font-semibold text-stone-800">{group.folderName}</span>
                  </label>
                  <span className="text-xs text-stone-500">{group.totalCount.toLocaleString()}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const isSelected = selectedListSet.has(option.key);
                    const isActive = !isFiltering || isSelected;

                    return (
                      <label
                        key={option.key}
                        className={[
                          'inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition',
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100',
                          isActive ? '' : 'opacity-60',
                        ].join(' ')}
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-emerald-700"
                          checked={isSelected}
                          onChange={() => toggleList(option.key)}
                        />
                        <span>{option.name}</span>
                        <span className="text-xs text-stone-500">{option.count.toLocaleString()}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
