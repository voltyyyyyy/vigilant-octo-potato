const oldCourseSections = new Set(['#sc2500-probability-and-statistical-inference', '#lecture-sequence', '#pick-a-revision-route', '#how-to-study-a-note']);
if (oldCourseSections.has(location.hash)) location.replace('/sc2500/' + location.search + location.hash);
