import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Delete Alarms",
					"value": "GET Delete Alarms",
					"action": "GET Delete Alarms",
					"description": "<p>Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation.</p> <p> If you specify an incorrect alarm name or make any other error in the operation, no alarms are deleted. To confirm that alarms were deleted successfully, you can use the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarms.html\">DescribeAlarms</a> operation after using <code>DeleteAlarms</code>.</p> <note> <p>It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite alarm B also depends on composite alarm A. In this scenario, you can't delete any composite alarm that is part of the cycle because there is always still a composite alarm that depends on that alarm that you want to delete.</p> <p>To get out of such a situation, you must break the cycle by changing the rule of one of the composite alarms in the cycle to remove a dependency that creates the cycle. The simplest change to make to break a cycle is to change the <code>AlarmRule</code> of one of the alarms to <code>false</code>. </p> <p>Additionally, the evaluation of composite alarms stops if CloudWatch detects a cycle in the evaluation path. </p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteAlarms"
						}
					}
				},
				{
					"name": "POST Delete Alarms",
					"value": "POST Delete Alarms",
					"action": "POST Delete Alarms",
					"description": "<p>Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation.</p> <p> If you specify an incorrect alarm name or make any other error in the operation, no alarms are deleted. To confirm that alarms were deleted successfully, you can use the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarms.html\">DescribeAlarms</a> operation after using <code>DeleteAlarms</code>.</p> <note> <p>It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite alarm B also depends on composite alarm A. In this scenario, you can't delete any composite alarm that is part of the cycle because there is always still a composite alarm that depends on that alarm that you want to delete.</p> <p>To get out of such a situation, you must break the cycle by changing the rule of one of the composite alarms in the cycle to remove a dependency that creates the cycle. The simplest change to make to break a cycle is to change the <code>AlarmRule</code> of one of the alarms to <code>false</code>. </p> <p>Additionally, the evaluation of composite alarms stops if CloudWatch detects a cycle in the evaluation path. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteAlarms"
						}
					}
				},
				{
					"name": "GET Delete Anomaly Detector",
					"value": "GET Delete Anomaly Detector",
					"action": "GET Delete Anomaly Detector",
					"description": " Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model\">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteAnomalyDetector"
						}
					}
				},
				{
					"name": "POST Delete Anomaly Detector",
					"value": "POST Delete Anomaly Detector",
					"action": "POST Delete Anomaly Detector",
					"description": " Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model\">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteAnomalyDetector"
						}
					}
				},
				{
					"name": "GET Delete Dashboards",
					"value": "GET Delete Dashboards",
					"action": "GET Delete Dashboards",
					"description": "Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteDashboards"
						}
					}
				},
				{
					"name": "POST Delete Dashboards",
					"value": "POST Delete Dashboards",
					"action": "POST Delete Dashboards",
					"description": "Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteDashboards"
						}
					}
				},
				{
					"name": "GET Delete Insight Rules",
					"value": "GET Delete Insight Rules",
					"action": "GET Delete Insight Rules",
					"description": "<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteInsightRules"
						}
					}
				},
				{
					"name": "POST Delete Insight Rules",
					"value": "POST Delete Insight Rules",
					"action": "POST Delete Insight Rules",
					"description": "<p>Permanently deletes the specified Contributor Insights rules.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteInsightRules"
						}
					}
				},
				{
					"name": "GET Delete Metric Stream",
					"value": "GET Delete Metric Stream",
					"action": "GET Delete Metric Stream",
					"description": "Permanently deletes the metric stream that you specify.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteMetricStream"
						}
					}
				},
				{
					"name": "POST Delete Metric Stream",
					"value": "POST Delete Metric Stream",
					"action": "POST Delete Metric Stream",
					"description": "Permanently deletes the metric stream that you specify.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteMetricStream"
						}
					}
				},
				{
					"name": "GET Describe Alarm History",
					"value": "GET Describe Alarm History",
					"action": "GET Describe Alarm History",
					"description": "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAlarmHistory"
						}
					}
				},
				{
					"name": "POST Describe Alarm History",
					"value": "POST Describe Alarm History",
					"action": "POST Describe Alarm History",
					"description": "<p>Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned.</p> <p>CloudWatch retains the history of an alarm even if you delete the alarm.</p> <p>To use this operation and return information about a composite alarm, you must be signed on with the <code>cloudwatch:DescribeAlarmHistory</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarmHistory</code> permission has a narrower scope.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAlarmHistory"
						}
					}
				},
				{
					"name": "GET Describe Alarms",
					"value": "GET Describe Alarms",
					"action": "GET Describe Alarms",
					"description": "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAlarms"
						}
					}
				},
				{
					"name": "POST Describe Alarms",
					"value": "POST Describe Alarms",
					"action": "POST Describe Alarms",
					"description": "<p>Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action.</p> <p>To use this operation and return information about composite alarms, you must be signed on with the <code>cloudwatch:DescribeAlarms</code> permission that is scoped to <code>*</code>. You can't return information about composite alarms if your <code>cloudwatch:DescribeAlarms</code> permission has a narrower scope.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAlarms"
						}
					}
				},
				{
					"name": "GET Describe Alarms For Metric",
					"value": "GET Describe Alarms For Metric",
					"action": "GET Describe Alarms For Metric",
					"description": "<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAlarmsForMetric"
						}
					}
				},
				{
					"name": "POST Describe Alarms For Metric",
					"value": "POST Describe Alarms For Metric",
					"action": "POST Describe Alarms For Metric",
					"description": "<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAlarmsForMetric"
						}
					}
				},
				{
					"name": "GET Describe Anomaly Detectors",
					"value": "GET Describe Anomaly Detectors",
					"action": "GET Describe Anomaly Detectors",
					"description": "Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAnomalyDetectors"
						}
					}
				},
				{
					"name": "POST Describe Anomaly Detectors",
					"value": "POST Describe Anomaly Detectors",
					"action": "POST Describe Anomaly Detectors",
					"description": "Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAnomalyDetectors"
						}
					}
				},
				{
					"name": "GET Describe Insight Rules",
					"value": "GET Describe Insight Rules",
					"action": "GET Describe Insight Rules",
					"description": "<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html\">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeInsightRules"
						}
					}
				},
				{
					"name": "POST Describe Insight Rules",
					"value": "POST Describe Insight Rules",
					"action": "POST Describe Insight Rules",
					"description": "<p>Returns a list of all the Contributor Insights rules in your account.</p> <p>For more information about Contributor Insights, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html\">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeInsightRules"
						}
					}
				},
				{
					"name": "GET Disable Alarm Actions",
					"value": "GET Disable Alarm Actions",
					"action": "GET Disable Alarm Actions",
					"description": "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DisableAlarmActions"
						}
					}
				},
				{
					"name": "POST Disable Alarm Actions",
					"value": "POST Disable Alarm Actions",
					"action": "POST Disable Alarm Actions",
					"description": "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DisableAlarmActions"
						}
					}
				},
				{
					"name": "GET Disable Insight Rules",
					"value": "GET Disable Insight Rules",
					"action": "GET Disable Insight Rules",
					"description": "Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DisableInsightRules"
						}
					}
				},
				{
					"name": "POST Disable Insight Rules",
					"value": "POST Disable Insight Rules",
					"action": "POST Disable Insight Rules",
					"description": "Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DisableInsightRules"
						}
					}
				},
				{
					"name": "GET Enable Alarm Actions",
					"value": "GET Enable Alarm Actions",
					"action": "GET Enable Alarm Actions",
					"description": "Enables the actions for the specified alarms.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=EnableAlarmActions"
						}
					}
				},
				{
					"name": "POST Enable Alarm Actions",
					"value": "POST Enable Alarm Actions",
					"action": "POST Enable Alarm Actions",
					"description": "Enables the actions for the specified alarms.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=EnableAlarmActions"
						}
					}
				},
				{
					"name": "GET Enable Insight Rules",
					"value": "GET Enable Insight Rules",
					"action": "GET Enable Insight Rules",
					"description": "Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=EnableInsightRules"
						}
					}
				},
				{
					"name": "POST Enable Insight Rules",
					"value": "POST Enable Insight Rules",
					"action": "POST Enable Insight Rules",
					"description": "Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=EnableInsightRules"
						}
					}
				},
				{
					"name": "GET Get Dashboard",
					"value": "GET Get Dashboard",
					"action": "GET Get Dashboard",
					"description": "<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetDashboard"
						}
					}
				},
				{
					"name": "POST Get Dashboard",
					"value": "POST Get Dashboard",
					"action": "POST Get Dashboard",
					"description": "<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetDashboard"
						}
					}
				},
				{
					"name": "GET Get Insight Rule Report",
					"value": "GET Get Insight Rule Report",
					"action": "GET Get Insight Rule Report",
					"description": "<p>This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group.</p> <p>You can also optionally return one or more statistics about each data point in the time series. These statistics can include the following:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetInsightRuleReport"
						}
					}
				},
				{
					"name": "POST Get Insight Rule Report",
					"value": "POST Get Insight Rule Report",
					"action": "POST Get Insight Rule Report",
					"description": "<p>This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group.</p> <p>You can also optionally return one or more statistics about each data point in the time series. These statistics can include the following:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetInsightRuleReport"
						}
					}
				},
				{
					"name": "GET Get Metric Data",
					"value": "GET Get Metric Data",
					"action": "GET Get Metric Data",
					"description": "<p>You can use the <code>GetMetricData</code> API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions.</p> <p>A <code>GetMetricData</code> operation that does not include a query can retrieve as many as 500 different metrics in a single request, with a total of as many as 100,800 data points. You can also optionally perform metric math expressions on the values of the returned statistics, to create new time series that represent new insights into your data. For example, using Lambda metrics, you could divide the Errors metric by the Invocations metric to get an error rate time series. For more information about metric math expressions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax\">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>If you include a Metrics Insights query, each <code>GetMetricData</code> operation can include only one query. But the same <code>GetMetricData</code> operation can also retrieve other metrics. Metrics Insights queries can query only the most recent three hours of metric data. For more information about Metrics Insights, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/query_with_cloudwatch-metrics-insights.html\">Query your metrics with CloudWatch Metrics Insights</a>.</p> <p>Calls to the <code>GetMetricData</code> API have a different pricing structure than calls to <code>GetMetricStatistics</code>. For more information about pricing, see <a href=\"https://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>.</p> <p>Amazon CloudWatch retains metric data as follows:</p> <ul> <li> <p>Data points with a period of less than 60 seconds are available for 3 hours. These data points are high-resolution metrics and are available only for custom metrics that have been defined with a <code>StorageResolution</code> of 1.</p> </li> <li> <p>Data points with a period of 60 seconds (1-minute) are available for 15 days.</p> </li> <li> <p>Data points with a period of 300 seconds (5-minute) are available for 63 days.</p> </li> <li> <p>Data points with a period of 3600 seconds (1 hour) are available for 455 days (15 months).</p> </li> </ul> <p>Data points that are initially published with a shorter period are aggregated together for long-term storage. For example, if you collect data using a period of 1 minute, the data remains available for 15 days with 1-minute resolution. After 15 days, this data is still available, but is aggregated and retrievable only with a resolution of 5 minutes. After 63 days, the data is further aggregated and is available with a resolution of 1 hour.</p> <p>If you omit <code>Unit</code> in your request, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p> <p> <b>Using Metrics Insights queries with metric math</b> </p> <p>You can't mix a Metric Insights query and metric math syntax in the same expression, but you can reference results from a Metrics Insights query within other Metric math expressions. A Metrics Insights query without a <b>GROUP BY</b> clause returns a single time-series (TS), and can be used as input for a metric math expression that expects a single time series. A Metrics Insights query with a <b>GROUP BY</b> clause returns an array of time-series (TS[]), and can be used as input for a metric math expression that expects an array of time series. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetMetricData"
						}
					}
				},
				{
					"name": "POST Get Metric Data",
					"value": "POST Get Metric Data",
					"action": "POST Get Metric Data",
					"description": "<p>You can use the <code>GetMetricData</code> API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions.</p> <p>A <code>GetMetricData</code> operation that does not include a query can retrieve as many as 500 different metrics in a single request, with a total of as many as 100,800 data points. You can also optionally perform metric math expressions on the values of the returned statistics, to create new time series that represent new insights into your data. For example, using Lambda metrics, you could divide the Errors metric by the Invocations metric to get an error rate time series. For more information about metric math expressions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax\">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>If you include a Metrics Insights query, each <code>GetMetricData</code> operation can include only one query. But the same <code>GetMetricData</code> operation can also retrieve other metrics. Metrics Insights queries can query only the most recent three hours of metric data. For more information about Metrics Insights, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/query_with_cloudwatch-metrics-insights.html\">Query your metrics with CloudWatch Metrics Insights</a>.</p> <p>Calls to the <code>GetMetricData</code> API have a different pricing structure than calls to <code>GetMetricStatistics</code>. For more information about pricing, see <a href=\"https://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>.</p> <p>Amazon CloudWatch retains metric data as follows:</p> <ul> <li> <p>Data points with a period of less than 60 seconds are available for 3 hours. These data points are high-resolution metrics and are available only for custom metrics that have been defined with a <code>StorageResolution</code> of 1.</p> </li> <li> <p>Data points with a period of 60 seconds (1-minute) are available for 15 days.</p> </li> <li> <p>Data points with a period of 300 seconds (5-minute) are available for 63 days.</p> </li> <li> <p>Data points with a period of 3600 seconds (1 hour) are available for 455 days (15 months).</p> </li> </ul> <p>Data points that are initially published with a shorter period are aggregated together for long-term storage. For example, if you collect data using a period of 1 minute, the data remains available for 15 days with 1-minute resolution. After 15 days, this data is still available, but is aggregated and retrievable only with a resolution of 5 minutes. After 63 days, the data is further aggregated and is available with a resolution of 1 hour.</p> <p>If you omit <code>Unit</code> in your request, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p> <p> <b>Using Metrics Insights queries with metric math</b> </p> <p>You can't mix a Metric Insights query and metric math syntax in the same expression, but you can reference results from a Metrics Insights query within other Metric math expressions. A Metrics Insights query without a <b>GROUP BY</b> clause returns a single time-series (TS), and can be used as input for a metric math expression that expects a single time series. A Metrics Insights query with a <b>GROUP BY</b> clause returns an array of time-series (TS[]), and can be used as input for a metric math expression that expects an array of time series. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetMetricData"
						}
					}
				},
				{
					"name": "GET Get Metric Statistics",
					"value": "GET Get Metric Statistics",
					"action": "GET Get Metric Statistics",
					"description": "<p>Gets statistics for the specified metric.</p> <p>The maximum number of data points returned from a single call is 1,440. If you request more than 1,440 data points, CloudWatch returns an error. To reduce the number of data points, you can narrow the specified time range and make multiple requests across adjacent time ranges, or you can increase the specified period. Data points are not returned in chronological order.</p> <p>CloudWatch aggregates data points based on the length of the period that you specify. For example, if you request statistics with a one-hour period, CloudWatch aggregates all data points with time stamps that fall within each one-hour period. Therefore, the number of values aggregated by CloudWatch is larger than the number of data points returned.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The SampleCount value of the statistic set is 1.</p> </li> <li> <p>The Min and the Max values of the statistic set are equal.</p> </li> </ul> <p>Percentile statistics are not available for metrics when any of the metric values are negative numbers.</p> <p>Amazon CloudWatch retains metric data as follows:</p> <ul> <li> <p>Data points with a period of less than 60 seconds are available for 3 hours. These data points are high-resolution metrics and are available only for custom metrics that have been defined with a <code>StorageResolution</code> of 1.</p> </li> <li> <p>Data points with a period of 60 seconds (1-minute) are available for 15 days.</p> </li> <li> <p>Data points with a period of 300 seconds (5-minute) are available for 63 days.</p> </li> <li> <p>Data points with a period of 3600 seconds (1 hour) are available for 455 days (15 months).</p> </li> </ul> <p>Data points that are initially published with a shorter period are aggregated together for long-term storage. For example, if you collect data using a period of 1 minute, the data remains available for 15 days with 1-minute resolution. After 15 days, this data is still available, but is aggregated and retrievable only with a resolution of 5 minutes. After 63 days, the data is further aggregated and is available with a resolution of 1 hour.</p> <p>CloudWatch started retaining 5-minute and 1-hour metric data as of July 9, 2016.</p> <p>For information about metrics and dimensions supported by Amazon Web Services services, see the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CW_Support_For_AWS.html\">Amazon CloudWatch Metrics and Dimensions Reference</a> in the <i>Amazon CloudWatch User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetMetricStatistics"
						}
					}
				},
				{
					"name": "POST Get Metric Statistics",
					"value": "POST Get Metric Statistics",
					"action": "POST Get Metric Statistics",
					"description": "<p>Gets statistics for the specified metric.</p> <p>The maximum number of data points returned from a single call is 1,440. If you request more than 1,440 data points, CloudWatch returns an error. To reduce the number of data points, you can narrow the specified time range and make multiple requests across adjacent time ranges, or you can increase the specified period. Data points are not returned in chronological order.</p> <p>CloudWatch aggregates data points based on the length of the period that you specify. For example, if you request statistics with a one-hour period, CloudWatch aggregates all data points with time stamps that fall within each one-hour period. Therefore, the number of values aggregated by CloudWatch is larger than the number of data points returned.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The SampleCount value of the statistic set is 1.</p> </li> <li> <p>The Min and the Max values of the statistic set are equal.</p> </li> </ul> <p>Percentile statistics are not available for metrics when any of the metric values are negative numbers.</p> <p>Amazon CloudWatch retains metric data as follows:</p> <ul> <li> <p>Data points with a period of less than 60 seconds are available for 3 hours. These data points are high-resolution metrics and are available only for custom metrics that have been defined with a <code>StorageResolution</code> of 1.</p> </li> <li> <p>Data points with a period of 60 seconds (1-minute) are available for 15 days.</p> </li> <li> <p>Data points with a period of 300 seconds (5-minute) are available for 63 days.</p> </li> <li> <p>Data points with a period of 3600 seconds (1 hour) are available for 455 days (15 months).</p> </li> </ul> <p>Data points that are initially published with a shorter period are aggregated together for long-term storage. For example, if you collect data using a period of 1 minute, the data remains available for 15 days with 1-minute resolution. After 15 days, this data is still available, but is aggregated and retrievable only with a resolution of 5 minutes. After 63 days, the data is further aggregated and is available with a resolution of 1 hour.</p> <p>CloudWatch started retaining 5-minute and 1-hour metric data as of July 9, 2016.</p> <p>For information about metrics and dimensions supported by Amazon Web Services services, see the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CW_Support_For_AWS.html\">Amazon CloudWatch Metrics and Dimensions Reference</a> in the <i>Amazon CloudWatch User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetMetricStatistics"
						}
					}
				},
				{
					"name": "GET Get Metric Stream",
					"value": "GET Get Metric Stream",
					"action": "GET Get Metric Stream",
					"description": "Returns information about the metric stream that you specify.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetMetricStream"
						}
					}
				},
				{
					"name": "POST Get Metric Stream",
					"value": "POST Get Metric Stream",
					"action": "POST Get Metric Stream",
					"description": "Returns information about the metric stream that you specify.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetMetricStream"
						}
					}
				},
				{
					"name": "GET Get Metric Widget Image",
					"value": "GET Get Metric Widget Image",
					"action": "GET Get Metric Widget Image",
					"description": "<p>You can use the <code>GetMetricWidgetImage</code> API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard.</p> <p>The graph you retrieve can include all CloudWatch metric graph features, including metric math and horizontal and vertical annotations.</p> <p>There is a limit of 20 transactions per second for this API. Each <code>GetMetricWidgetImage</code> action has the following limits:</p> <ul> <li> <p>As many as 100 metrics in the graph.</p> </li> <li> <p>Up to 100 KB uncompressed payload.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=GetMetricWidgetImage"
						}
					}
				},
				{
					"name": "POST Get Metric Widget Image",
					"value": "POST Get Metric Widget Image",
					"action": "POST Get Metric Widget Image",
					"description": "<p>You can use the <code>GetMetricWidgetImage</code> API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard.</p> <p>The graph you retrieve can include all CloudWatch metric graph features, including metric math and horizontal and vertical annotations.</p> <p>There is a limit of 20 transactions per second for this API. Each <code>GetMetricWidgetImage</code> action has the following limits:</p> <ul> <li> <p>As many as 100 metrics in the graph.</p> </li> <li> <p>Up to 100 KB uncompressed payload.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=GetMetricWidgetImage"
						}
					}
				},
				{
					"name": "GET List Dashboards",
					"value": "GET List Dashboards",
					"action": "GET List Dashboards",
					"description": "<p>Returns a list of the dashboards for your account. If you include <code>DashboardNamePrefix</code>, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. </p> <p> <code>ListDashboards</code> returns up to 1000 results on one page. If there are more than 1000 dashboards, you can call <code>ListDashboards</code> again and include the value you received for <code>NextToken</code> in the first call, to receive the next 1000 results.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListDashboards"
						}
					}
				},
				{
					"name": "POST List Dashboards",
					"value": "POST List Dashboards",
					"action": "POST List Dashboards",
					"description": "<p>Returns a list of the dashboards for your account. If you include <code>DashboardNamePrefix</code>, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. </p> <p> <code>ListDashboards</code> returns up to 1000 results on one page. If there are more than 1000 dashboards, you can call <code>ListDashboards</code> again and include the value you received for <code>NextToken</code> in the first call, to receive the next 1000 results.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListDashboards"
						}
					}
				},
				{
					"name": "GET List Managed Insight Rules",
					"value": "GET List Managed Insight Rules",
					"action": "GET List Managed Insight Rules",
					"description": " Returns a list that contains the number of managed Contributor Insights rules in your account. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListManagedInsightRules"
						}
					}
				},
				{
					"name": "POST List Managed Insight Rules",
					"value": "POST List Managed Insight Rules",
					"action": "POST List Managed Insight Rules",
					"description": " Returns a list that contains the number of managed Contributor Insights rules in your account. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListManagedInsightRules"
						}
					}
				},
				{
					"name": "GET List Metric Streams",
					"value": "GET List Metric Streams",
					"action": "GET List Metric Streams",
					"description": "Returns a list of metric streams in this account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListMetricStreams"
						}
					}
				},
				{
					"name": "POST List Metric Streams",
					"value": "POST List Metric Streams",
					"action": "POST List Metric Streams",
					"description": "Returns a list of metric streams in this account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListMetricStreams"
						}
					}
				},
				{
					"name": "GET List Metrics",
					"value": "GET List Metrics",
					"action": "GET List Metrics",
					"description": "<p>List the specified metrics. You can use the returned metrics with <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a> to get statistical data.</p> <p>Up to 500 results are returned for any one call. To retrieve additional results, use the returned token with subsequent calls.</p> <p>After you create a metric, allow up to 15 minutes for the metric to appear. To see metric statistics sooner, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view metrics from the linked source accounts. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html\">CloudWatch cross-account observability</a>.</p> <p> <code>ListMetrics</code> doesn't return information about metrics if those metrics haven't reported data in the past two weeks. To retrieve those metrics, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListMetrics"
						}
					}
				},
				{
					"name": "POST List Metrics",
					"value": "POST List Metrics",
					"action": "POST List Metrics",
					"description": "<p>List the specified metrics. You can use the returned metrics with <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a> to get statistical data.</p> <p>Up to 500 results are returned for any one call. To retrieve additional results, use the returned token with subsequent calls.</p> <p>After you create a metric, allow up to 15 minutes for the metric to appear. To see metric statistics sooner, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view metrics from the linked source accounts. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html\">CloudWatch cross-account observability</a>.</p> <p> <code>ListMetrics</code> doesn't return information about metrics if those metrics haven't reported data in the past two weeks. To retrieve those metrics, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListMetrics"
						}
					}
				},
				{
					"name": "GET List Tags For Resource",
					"value": "GET List Tags For Resource",
					"action": "GET List Tags For Resource",
					"description": "Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "POST List Tags For Resource",
					"value": "POST List Tags For Resource",
					"action": "POST List Tags For Resource",
					"description": "Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "GET Put Anomaly Detector",
					"value": "GET Put Anomaly Detector",
					"action": "GET Put Anomaly Detector",
					"description": "<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html\">CloudWatch Anomaly Detection</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutAnomalyDetector"
						}
					}
				},
				{
					"name": "POST Put Anomaly Detector",
					"value": "POST Put Anomaly Detector",
					"action": "POST Put Anomaly Detector",
					"description": "<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html\">CloudWatch Anomaly Detection</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutAnomalyDetector"
						}
					}
				},
				{
					"name": "GET Put Composite Alarm",
					"value": "GET Put Composite Alarm",
					"action": "GET Put Composite Alarm",
					"description": "<p>Creates or updates a <i>composite alarm</i>. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met.</p> <p>The alarms specified in a composite alarm's rule expression can include metric alarms and other composite alarms. The rule expression of a composite alarm can include as many as 100 underlying alarms. Any single alarm can be included in the rule expressions of as many as 150 composite alarms.</p> <p>Using composite alarms can reduce alarm noise. You can create multiple metric alarms, and also create a composite alarm and set up alerts only for the composite alarm. For example, you could create a composite alarm that goes into ALARM state only when more than one of the underlying metric alarms are in ALARM state.</p> <p>Currently, the only alarm actions that can be taken by composite alarms are notifying SNS topics.</p> <note> <p>It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite alarm B also depends on composite alarm A. In this scenario, you can't delete any composite alarm that is part of the cycle because there is always still a composite alarm that depends on that alarm that you want to delete.</p> <p>To get out of such a situation, you must break the cycle by changing the rule of one of the composite alarms in the cycle to remove a dependency that creates the cycle. The simplest change to make to break a cycle is to change the <code>AlarmRule</code> of one of the alarms to <code>false</code>. </p> <p>Additionally, the evaluation of composite alarms stops if CloudWatch detects a cycle in the evaluation path. </p> </note> <p>When this operation creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed. For a composite alarm, this initial time after creation is the only time that the alarm can be in <code>INSUFFICIENT_DATA</code> state.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm.</p> <p>To use this operation, you must be signed on with the <code>cloudwatch:PutCompositeAlarm</code> permission that is scoped to <code>*</code>. You can't create a composite alarms if your <code>cloudwatch:PutCompositeAlarm</code> permission has a narrower scope.</p> <p>If you are an IAM user, you must have <code>iam:CreateServiceLinkedRole</code> to create a composite alarm that has Systems Manager OpsItem actions.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutCompositeAlarm"
						}
					}
				},
				{
					"name": "POST Put Composite Alarm",
					"value": "POST Put Composite Alarm",
					"action": "POST Put Composite Alarm",
					"description": "<p>Creates or updates a <i>composite alarm</i>. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met.</p> <p>The alarms specified in a composite alarm's rule expression can include metric alarms and other composite alarms. The rule expression of a composite alarm can include as many as 100 underlying alarms. Any single alarm can be included in the rule expressions of as many as 150 composite alarms.</p> <p>Using composite alarms can reduce alarm noise. You can create multiple metric alarms, and also create a composite alarm and set up alerts only for the composite alarm. For example, you could create a composite alarm that goes into ALARM state only when more than one of the underlying metric alarms are in ALARM state.</p> <p>Currently, the only alarm actions that can be taken by composite alarms are notifying SNS topics.</p> <note> <p>It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite alarm B also depends on composite alarm A. In this scenario, you can't delete any composite alarm that is part of the cycle because there is always still a composite alarm that depends on that alarm that you want to delete.</p> <p>To get out of such a situation, you must break the cycle by changing the rule of one of the composite alarms in the cycle to remove a dependency that creates the cycle. The simplest change to make to break a cycle is to change the <code>AlarmRule</code> of one of the alarms to <code>false</code>. </p> <p>Additionally, the evaluation of composite alarms stops if CloudWatch detects a cycle in the evaluation path. </p> </note> <p>When this operation creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed. For a composite alarm, this initial time after creation is the only time that the alarm can be in <code>INSUFFICIENT_DATA</code> state.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm.</p> <p>To use this operation, you must be signed on with the <code>cloudwatch:PutCompositeAlarm</code> permission that is scoped to <code>*</code>. You can't create a composite alarms if your <code>cloudwatch:PutCompositeAlarm</code> permission has a narrower scope.</p> <p>If you are an IAM user, you must have <code>iam:CreateServiceLinkedRole</code> to create a composite alarm that has Systems Manager OpsItem actions.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutCompositeAlarm"
						}
					}
				},
				{
					"name": "GET Put Dashboard",
					"value": "GET Put Dashboard",
					"action": "GET Put Dashboard",
					"description": "<p>Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here.</p> <p>All dashboards in your account are global, not region-specific.</p> <p>A simple way to create a dashboard using <code>PutDashboard</code> is to copy an existing dashboard. To copy an existing dashboard using the console, you can load the dashboard and then use the View/edit source command in the Actions menu to display the JSON block for that dashboard. Another way to copy a dashboard is to use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code>.</p> <p>When you create a dashboard with <code>PutDashboard</code>, a good practice is to add a text widget at the top of the dashboard with a message that the dashboard was created by script and should not be changed in the console. This message could also point console users to the location of the <code>DashboardBody</code> script or the CloudFormation template used to create the dashboard.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutDashboard"
						}
					}
				},
				{
					"name": "POST Put Dashboard",
					"value": "POST Put Dashboard",
					"action": "POST Put Dashboard",
					"description": "<p>Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here.</p> <p>All dashboards in your account are global, not region-specific.</p> <p>A simple way to create a dashboard using <code>PutDashboard</code> is to copy an existing dashboard. To copy an existing dashboard using the console, you can load the dashboard and then use the View/edit source command in the Actions menu to display the JSON block for that dashboard. Another way to copy a dashboard is to use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code>.</p> <p>When you create a dashboard with <code>PutDashboard</code>, a good practice is to add a text widget at the top of the dashboard with a message that the dashboard was created by script and should not be changed in the console. This message could also point console users to the location of the <code>DashboardBody</code> script or the CloudFormation template used to create the dashboard.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutDashboard"
						}
					}
				},
				{
					"name": "GET Put Insight Rule",
					"value": "GET Put Insight Rule",
					"action": "GET Put Insight Rule",
					"description": "<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html\">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutInsightRule"
						}
					}
				},
				{
					"name": "POST Put Insight Rule",
					"value": "POST Put Insight Rule",
					"action": "POST Put Insight Rule",
					"description": "<p>Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html\">Using Contributor Insights to Analyze High-Cardinality Data</a>.</p> <p>If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutInsightRule"
						}
					}
				},
				{
					"name": "GET Put Managed Insight Rules",
					"value": "GET Put Managed Insight Rules",
					"action": "GET Put Managed Insight Rules",
					"description": " Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutManagedInsightRules"
						}
					}
				},
				{
					"name": "POST Put Managed Insight Rules",
					"value": "POST Put Managed Insight Rules",
					"action": "POST Put Managed Insight Rules",
					"description": " Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutManagedInsightRules"
						}
					}
				},
				{
					"name": "GET Put Metric Alarm",
					"value": "GET Put Metric Alarm",
					"action": "GET Put Metric Alarm",
					"description": "<p>Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, or Metrics Insights query. For more information about using a Metrics Insights query for an alarm, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Metrics_Insights_Alarm.html\">Create alarms on Metrics Insights queries</a>.</p> <p>Alarms based on anomaly detection models cannot have Auto Scaling actions.</p> <p>When this operation creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm.</p> <p>If you are an IAM user, you must have Amazon EC2 permissions for some alarm operations:</p> <ul> <li> <p>The <code>iam:CreateServiceLinkedRole</code> permission for all alarms with EC2 actions</p> </li> <li> <p>The <code>iam:CreateServiceLinkedRole</code> permissions to create an alarm with Systems Manager OpsItem or response plan actions.</p> </li> </ul> <p>The first time you create an alarm in the Amazon Web Services Management Console, the CLI, or by using the PutMetricAlarm API, CloudWatch creates the necessary service-linked role for you. The service-linked roles are called <code>AWSServiceRoleForCloudWatchEvents</code> and <code>AWSServiceRoleForCloudWatchAlarms_ActionSSM</code>. For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html#iam-term-service-linked-role\">Amazon Web Services service-linked role</a>.</p> <p> <b>Cross-account alarms</b> </p> <p>You can set an alarm on metrics in the current account, or in another account. To create a cross-account alarm that watches a metric in a different account, you must have completed the following pre-requisites:</p> <ul> <li> <p>The account where the metrics are located (the <i>sharing account</i>) must already have a sharing role named <b>CloudWatch-CrossAccountSharingRole</b>. If it does not already have this role, you must create it using the instructions in <b>Set up a sharing account</b> in <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#enable-cross-account-cross-Region\"> Cross-account cross-Region CloudWatch console</a>. The policy for that role must grant access to the ID of the account where you are creating the alarm. </p> </li> <li> <p>The account where you are creating the alarm (the <i>monitoring account</i>) must already have a service-linked role named <b>AWSServiceRoleForCloudWatchCrossAccount</b> to allow CloudWatch to assume the sharing role in the sharing account. If it does not, you must create it following the directions in <b>Set up a monitoring account</b> in <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#enable-cross-account-cross-Region\"> Cross-account cross-Region CloudWatch console</a>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutMetricAlarm"
						}
					}
				},
				{
					"name": "POST Put Metric Alarm",
					"value": "POST Put Metric Alarm",
					"action": "POST Put Metric Alarm",
					"description": "<p>Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, or Metrics Insights query. For more information about using a Metrics Insights query for an alarm, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Metrics_Insights_Alarm.html\">Create alarms on Metrics Insights queries</a>.</p> <p>Alarms based on anomaly detection models cannot have Auto Scaling actions.</p> <p>When this operation creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm.</p> <p>If you are an IAM user, you must have Amazon EC2 permissions for some alarm operations:</p> <ul> <li> <p>The <code>iam:CreateServiceLinkedRole</code> permission for all alarms with EC2 actions</p> </li> <li> <p>The <code>iam:CreateServiceLinkedRole</code> permissions to create an alarm with Systems Manager OpsItem or response plan actions.</p> </li> </ul> <p>The first time you create an alarm in the Amazon Web Services Management Console, the CLI, or by using the PutMetricAlarm API, CloudWatch creates the necessary service-linked role for you. The service-linked roles are called <code>AWSServiceRoleForCloudWatchEvents</code> and <code>AWSServiceRoleForCloudWatchAlarms_ActionSSM</code>. For more information, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html#iam-term-service-linked-role\">Amazon Web Services service-linked role</a>.</p> <p> <b>Cross-account alarms</b> </p> <p>You can set an alarm on metrics in the current account, or in another account. To create a cross-account alarm that watches a metric in a different account, you must have completed the following pre-requisites:</p> <ul> <li> <p>The account where the metrics are located (the <i>sharing account</i>) must already have a sharing role named <b>CloudWatch-CrossAccountSharingRole</b>. If it does not already have this role, you must create it using the instructions in <b>Set up a sharing account</b> in <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#enable-cross-account-cross-Region\"> Cross-account cross-Region CloudWatch console</a>. The policy for that role must grant access to the ID of the account where you are creating the alarm. </p> </li> <li> <p>The account where you are creating the alarm (the <i>monitoring account</i>) must already have a service-linked role named <b>AWSServiceRoleForCloudWatchCrossAccount</b> to allow CloudWatch to assume the sharing role in the sharing account. If it does not, you must create it following the directions in <b>Set up a monitoring account</b> in <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#enable-cross-account-cross-Region\"> Cross-account cross-Region CloudWatch console</a>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutMetricAlarm"
						}
					}
				},
				{
					"name": "GET Put Metric Data",
					"value": "GET Put Metric Data",
					"action": "GET Put Metric Data",
					"description": "<p>Publishes metric data points to Amazon CloudWatch. CloudWatch associates the data points with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html\">ListMetrics</a>.</p> <p>You can publish either individual data points in the <code>Value</code> field, or arrays of values and the number of times each value occurred during the period by using the <code>Values</code> and <code>Counts</code> fields in the <code>MetricDatum</code> structure. Using the <code>Values</code> and <code>Counts</code> method enables you to publish up to 150 values per metric with one <code>PutMetricData</code> request, and supports retrieving percentile statistics on this data.</p> <p>Each <code>PutMetricData</code> request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limited to no more than 1000 different metrics.</p> <p>Although the <code>Value</code> parameter accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p> <p>You can use up to 30 dimensions per metric to further clarify what data the metric collects. Each dimension consists of a Name and Value pair. For more information about specifying dimensions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html\">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>You specify the time stamp to be associated with each data point. You can specify time stamps that are as much as two weeks before the current date, and as much as 2 hours after the current day and time.</p> <p>Data points with time stamps from 24 hours ago or longer can take at least 48 hours to become available for <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a> from the time they are submitted. Data points with time stamps between 3 and 24 hours ago can take as much as 2 hours to become available for for <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The <code>SampleCount</code> value of the statistic set is 1 and <code>Min</code>, <code>Max</code>, and <code>Sum</code> are all equal.</p> </li> <li> <p>The <code>Min</code> and <code>Max</code> are equal, and <code>Sum</code> is equal to <code>Min</code> multiplied by <code>SampleCount</code>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutMetricData"
						}
					}
				},
				{
					"name": "POST Put Metric Data",
					"value": "POST Put Metric Data",
					"action": "POST Put Metric Data",
					"description": "<p>Publishes metric data points to Amazon CloudWatch. CloudWatch associates the data points with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html\">ListMetrics</a>.</p> <p>You can publish either individual data points in the <code>Value</code> field, or arrays of values and the number of times each value occurred during the period by using the <code>Values</code> and <code>Counts</code> fields in the <code>MetricDatum</code> structure. Using the <code>Values</code> and <code>Counts</code> method enables you to publish up to 150 values per metric with one <code>PutMetricData</code> request, and supports retrieving percentile statistics on this data.</p> <p>Each <code>PutMetricData</code> request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limited to no more than 1000 different metrics.</p> <p>Although the <code>Value</code> parameter accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p> <p>You can use up to 30 dimensions per metric to further clarify what data the metric collects. Each dimension consists of a Name and Value pair. For more information about specifying dimensions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html\">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>You specify the time stamp to be associated with each data point. You can specify time stamps that are as much as two weeks before the current date, and as much as 2 hours after the current day and time.</p> <p>Data points with time stamps from 24 hours ago or longer can take at least 48 hours to become available for <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a> from the time they are submitted. Data points with time stamps between 3 and 24 hours ago can take as much as 2 hours to become available for for <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html\">GetMetricData</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html\">GetMetricStatistics</a>.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The <code>SampleCount</code> value of the statistic set is 1 and <code>Min</code>, <code>Max</code>, and <code>Sum</code> are all equal.</p> </li> <li> <p>The <code>Min</code> and <code>Max</code> are equal, and <code>Sum</code> is equal to <code>Min</code> multiplied by <code>SampleCount</code>.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutMetricData"
						}
					}
				},
				{
					"name": "GET Put Metric Stream",
					"value": "GET Put Metric Stream",
					"action": "GET Put Metric Stream",
					"description": "<p>Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html\"> Using Metric Streams</a>.</p> <p>To create a metric stream, you must be signed in to an account that has the <code>iam:PassRole</code> permission and either the <code>CloudWatchFullAccess</code> policy or the <code>cloudwatch:PutMetricStream</code> permission.</p> <p>When you create or update a metric stream, you choose one of the following:</p> <ul> <li> <p>Stream metrics from all metric namespaces in the account.</p> </li> <li> <p>Stream metrics from all metric namespaces in the account, except for the namespaces that you list in <code>ExcludeFilters</code>.</p> </li> <li> <p>Stream metrics from only the metric namespaces that you list in <code>IncludeFilters</code>.</p> </li> </ul> <p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use the <code>StatisticsConfigurations</code> parameter to have the metric stream send additional statistics in the stream. Streaming additional statistics incurs additional costs. For more information, see <a href=\"https://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>. </p> <p>When you use <code>PutMetricStream</code> to create a new metric stream, the stream is created in the <code>running</code> state. If you use it to update an existing stream, the state of the stream is not changed.</p> <p>If you are using CloudWatch cross-account observability and you create a metric stream in a monitoring account, you can choose whether to include metrics from source accounts in the stream. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html\">CloudWatch cross-account observability</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=PutMetricStream"
						}
					}
				},
				{
					"name": "POST Put Metric Stream",
					"value": "POST Put Metric Stream",
					"action": "POST Put Metric Stream",
					"description": "<p>Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html\"> Using Metric Streams</a>.</p> <p>To create a metric stream, you must be signed in to an account that has the <code>iam:PassRole</code> permission and either the <code>CloudWatchFullAccess</code> policy or the <code>cloudwatch:PutMetricStream</code> permission.</p> <p>When you create or update a metric stream, you choose one of the following:</p> <ul> <li> <p>Stream metrics from all metric namespaces in the account.</p> </li> <li> <p>Stream metrics from all metric namespaces in the account, except for the namespaces that you list in <code>ExcludeFilters</code>.</p> </li> <li> <p>Stream metrics from only the metric namespaces that you list in <code>IncludeFilters</code>.</p> </li> </ul> <p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use the <code>StatisticsConfigurations</code> parameter to have the metric stream send additional statistics in the stream. Streaming additional statistics incurs additional costs. For more information, see <a href=\"https://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>. </p> <p>When you use <code>PutMetricStream</code> to create a new metric stream, the stream is created in the <code>running</code> state. If you use it to update an existing stream, the state of the stream is not changed.</p> <p>If you are using CloudWatch cross-account observability and you create a metric stream in a monitoring account, you can choose whether to include metrics from source accounts in the stream. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html\">CloudWatch cross-account observability</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=PutMetricStream"
						}
					}
				},
				{
					"name": "GET Set Alarm State",
					"value": "GET Set Alarm State",
					"action": "GET Set Alarm State",
					"description": "<p>Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to <code>ALARM</code> sends an SNS message.</p> <p>Metric alarms returns to their actual state quickly, often within seconds. Because the metric alarm state change happens quickly, it is typically only visible in the alarm's <b>History</b> tab in the Amazon CloudWatch console or through <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarmHistory.html\">DescribeAlarmHistory</a>.</p> <p>If you use <code>SetAlarmState</code> on a composite alarm, the composite alarm is not guaranteed to return to its actual state. It returns to its actual state only once any of its children alarms change state. It is also reevaluated if you update its configuration.</p> <p>If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling policies, you must include information in the <code>StateReasonData</code> parameter to enable the policy to take the correct action.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SetAlarmState"
						}
					}
				},
				{
					"name": "POST Set Alarm State",
					"value": "POST Set Alarm State",
					"action": "POST Set Alarm State",
					"description": "<p>Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to <code>ALARM</code> sends an SNS message.</p> <p>Metric alarms returns to their actual state quickly, often within seconds. Because the metric alarm state change happens quickly, it is typically only visible in the alarm's <b>History</b> tab in the Amazon CloudWatch console or through <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarmHistory.html\">DescribeAlarmHistory</a>.</p> <p>If you use <code>SetAlarmState</code> on a composite alarm, the composite alarm is not guaranteed to return to its actual state. It returns to its actual state only once any of its children alarms change state. It is also reevaluated if you update its configuration.</p> <p>If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling policies, you must include information in the <code>StateReasonData</code> parameter to enable the policy to take the correct action.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SetAlarmState"
						}
					}
				},
				{
					"name": "GET Start Metric Streams",
					"value": "GET Start Metric Streams",
					"action": "GET Start Metric Streams",
					"description": "Starts the streaming of metrics for one or more of your metric streams.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=StartMetricStreams"
						}
					}
				},
				{
					"name": "POST Start Metric Streams",
					"value": "POST Start Metric Streams",
					"action": "POST Start Metric Streams",
					"description": "Starts the streaming of metrics for one or more of your metric streams.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=StartMetricStreams"
						}
					}
				},
				{
					"name": "GET Stop Metric Streams",
					"value": "GET Stop Metric Streams",
					"action": "GET Stop Metric Streams",
					"description": "Stops the streaming of metrics for one or more of your metric streams.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=StopMetricStreams"
						}
					}
				},
				{
					"name": "POST Stop Metric Streams",
					"value": "POST Stop Metric Streams",
					"action": "POST Stop Metric Streams",
					"description": "Stops the streaming of metrics for one or more of your metric streams.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=StopMetricStreams"
						}
					}
				},
				{
					"name": "GET Tag Resource",
					"value": "GET Tag Resource",
					"action": "GET Tag Resource",
					"description": "<p>Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms and Contributor Insights rules.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with an alarm that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a CloudWatch resource.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=TagResource"
						}
					}
				},
				{
					"name": "POST Tag Resource",
					"value": "POST Tag Resource",
					"action": "POST Tag Resource",
					"description": "<p>Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms and Contributor Insights rules.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with an alarm that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a CloudWatch resource.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=TagResource"
						}
					}
				},
				{
					"name": "GET Untag Resource",
					"value": "GET Untag Resource",
					"action": "GET Untag Resource",
					"description": "Removes one or more tags from the specified resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UntagResource"
						}
					}
				},
				{
					"name": "POST Untag Resource",
					"value": "POST Untag Resource",
					"action": "POST Untag Resource",
					"description": "Removes one or more tags from the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UntagResource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Action=DeleteAlarms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Names",
			"name": "AlarmNames",
			"required": true,
			"description": "The alarms to be deleted. Do not enclose the alarm names in quote marks.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteAlarms",
			"type": "options",
			"options": [
				{
					"name": "Delete Alarms",
					"value": "DeleteAlarms"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteAlarms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteAlarms",
			"type": "options",
			"options": [
				{
					"name": "Delete Alarms",
					"value": "DeleteAlarms"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteAlarms<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Alarms"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteAnomalyDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"description": "The namespace associated with the anomaly detection model to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"description": "The metric name associated with the anomaly detection model to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The metric dimensions associated with the anomaly detection model to delete.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Stat",
			"name": "Stat",
			"description": "The statistic associated with the anomaly detection model to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Stat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Single Metric Anomaly Detector",
			"name": "SingleMetricAnomalyDetector",
			"description": "<p>A single metric anomaly detector to be deleted.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMathAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the <code>SingleMetricAnomalyDetector</code> property.</p>",
			"default": "{\n  \"MetricName\": {},\n  \"Dimensions\": {},\n  \"Stat\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SingleMetricAnomalyDetector",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Metric Math Anomaly Detector",
			"name": "MetricMathAnomalyDetector",
			"description": "<p>The metric math anomaly detector to be deleted.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code>,</p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>DeleteAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the <code>MetricMathAnomalyDetector</code> property.</p>",
			"default": "{\n  \"MetricDataQueries\": [\n    {\n      \"Id\": {},\n      \"MetricStat\": {},\n      \"Expression\": {},\n      \"Label\": {},\n      \"ReturnData\": {},\n      \"Period\": {},\n      \"AccountId\": {}\n    }\n  ]\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricMathAnomalyDetector",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteAnomalyDetector",
			"type": "options",
			"options": [
				{
					"name": "Delete Anomaly Detector",
					"value": "DeleteAnomalyDetector"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteAnomalyDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteAnomalyDetector",
			"type": "options",
			"options": [
				{
					"name": "Delete Anomaly Detector",
					"value": "DeleteAnomalyDetector"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteAnomalyDetector<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteDashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Names",
			"name": "DashboardNames",
			"required": true,
			"description": "The dashboards to be deleted. This parameter is required.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "DashboardNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDashboards",
			"type": "options",
			"options": [
				{
					"name": "Delete Dashboards",
					"value": "DeleteDashboards"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteDashboards",
			"type": "options",
			"options": [
				{
					"name": "Delete Dashboards",
					"value": "DeleteDashboards"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteDashboards<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Dashboards"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule Names",
			"name": "RuleNames",
			"required": true,
			"description": "An array of the rule names to delete. If you need to find out the names of your rules, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html\">DescribeInsightRules</a>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Delete Insight Rules",
					"value": "DeleteInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Delete Insight Rules",
					"value": "DeleteInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the metric stream to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Delete Metric Stream",
					"value": "DeleteMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Delete Metric Stream",
					"value": "DeleteMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteMetricStream<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAlarmHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name",
			"name": "AlarmName",
			"description": "The name of the alarm.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Alarm Types",
			"name": "AlarmTypes",
			"description": "Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "History Item Type",
			"name": "HistoryItemType",
			"description": "The type of alarm histories to retrieve.",
			"default": "ConfigurationUpdate",
			"type": "options",
			"options": [
				{
					"name": "Configuration Update",
					"value": "ConfigurationUpdate"
				},
				{
					"name": "State Update",
					"value": "StateUpdate"
				},
				{
					"name": "Action",
					"value": "Action"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "HistoryItemType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "StartDate",
			"description": "The starting date to retrieve alarm history.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "EndDate",
			"description": "The ending date to retrieve alarm history.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "The maximum number of alarm history records to retrieve.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The token returned by a previous call to indicate that there is more data available.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Scan By",
			"name": "ScanBy",
			"description": "Specified whether to return the newest or oldest alarm history first. Specify <code>TimestampDescending</code> to have the newest event history returned first, and specify <code>TimestampAscending</code> to have the oldest history returned first.",
			"default": "TimestampDescending",
			"type": "options",
			"options": [
				{
					"name": "Timestamp Descending",
					"value": "TimestampDescending"
				},
				{
					"name": "Timestamp Ascending",
					"value": "TimestampAscending"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ScanBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarmHistory",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarm History",
					"value": "DescribeAlarmHistory"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarmHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarmHistory",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarm History",
					"value": "DescribeAlarmHistory"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarmHistory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarm History"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAlarms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Names",
			"name": "AlarmNames",
			"description": "The names of the alarms to retrieve information about.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name Prefix",
			"name": "AlarmNamePrefix",
			"description": "<p>An alarm name prefix. If you specify this parameter, you receive information about all alarms that have names that start with this prefix.</p> <p>If this parameter is specified, you cannot specify <code>AlarmNames</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Types",
			"name": "AlarmTypes",
			"description": "Use this parameter to specify whether you want the operation to return metric alarms or composite alarms. If you omit this parameter, only metric alarms are returned.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Children Of Alarm Name",
			"name": "ChildrenOfAlarmName",
			"description": "<p>If you use this parameter and specify the name of a composite alarm, the operation returns information about the \"children\" alarms of the alarm you specify. These are the metric alarms and composite alarms referenced in the <code>AlarmRule</code> field of the composite alarm that you specify in <code>ChildrenOfAlarmName</code>. Information about the composite alarm that you name in <code>ChildrenOfAlarmName</code> is not returned.</p> <p>If you specify <code>ChildrenOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the <code>Alarm Name</code>, <code>ARN</code>, <code>StateValue</code> (OK/ALARM/INSUFFICIENT_DATA), and <code>StateUpdatedTimestamp</code> information are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ChildrenOfAlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Parents Of Alarm Name",
			"name": "ParentsOfAlarmName",
			"description": "<p>If you use this parameter and specify the name of a metric or composite alarm, the operation returns information about the \"parent\" alarms of the alarm you specify. These are the composite alarms that have <code>AlarmRule</code> parameters that reference the alarm named in <code>ParentsOfAlarmName</code>. Information about the alarm that you specify in <code>ParentsOfAlarmName</code> is not returned.</p> <p>If you specify <code>ParentsOfAlarmName</code>, you cannot specify any other parameters in the request except for <code>MaxRecords</code> and <code>NextToken</code>. If you do so, you receive a validation error.</p> <note> <p>Only the Alarm Name and ARN are returned by this operation when you use this parameter. To get complete information about these alarms, perform another <code>DescribeAlarms</code> operation and specify the parent alarm names in the <code>AlarmNames</code> parameter.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ParentsOfAlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "State Value",
			"name": "StateValue",
			"description": "Specify this parameter to receive information only about alarms that are currently in the state that you specify.",
			"default": "OK",
			"type": "options",
			"options": [
				{
					"name": "OK",
					"value": "OK"
				},
				{
					"name": "ALARM",
					"value": "ALARM"
				},
				{
					"name": "INSUFFICIENT DATA",
					"value": "INSUFFICIENT_DATA"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "StateValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Action Prefix",
			"name": "ActionPrefix",
			"description": "Use this parameter to filter the results of the operation to only those alarms that use a certain alarm action. For example, you could specify the ARN of an SNS topic to find all alarms that send notifications to that topic.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "The maximum number of alarm descriptions to retrieve.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The token returned by a previous call to indicate that there is more data available.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarms",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarms",
					"value": "DescribeAlarms"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarms",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarms",
					"value": "DescribeAlarms"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarms<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAlarmsForMetric",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"required": true,
			"description": "The name of the metric.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"required": true,
			"description": "The namespace of the metric.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Statistic",
			"name": "Statistic",
			"description": "The statistic for the metric, other than percentiles. For percentile statistics, use <code>ExtendedStatistics</code>.",
			"default": "SampleCount",
			"type": "options",
			"options": [
				{
					"name": "Sample Count",
					"value": "SampleCount"
				},
				{
					"name": "Average",
					"value": "Average"
				},
				{
					"name": "Sum",
					"value": "Sum"
				},
				{
					"name": "Minimum",
					"value": "Minimum"
				},
				{
					"name": "Maximum",
					"value": "Maximum"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Statistic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Extended Statistic",
			"name": "ExtendedStatistic",
			"description": "The percentile statistic for the metric. Specify a value between p0.0 and p100.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExtendedStatistic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The dimensions associated with the metric. If the metric has any associated dimensions, you must specify them in order for the call to succeed.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "Period",
			"description": "The period, in seconds, over which the statistic is applied.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Unit",
			"name": "Unit",
			"description": "The unit for the metric.",
			"default": "Seconds",
			"type": "options",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Unit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarmsForMetric",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarms For Metric",
					"value": "DescribeAlarmsForMetric"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarmsForMetric",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAlarmsForMetric",
			"type": "options",
			"options": [
				{
					"name": "Describe Alarms For Metric",
					"value": "DescribeAlarmsForMetric"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAlarmsForMetric<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Alarms For Metric"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAnomalyDetectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Use the token returned by the previous operation to request the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "<p>The maximum number of results to return in one operation. The maximum value that you can specify is 100.</p> <p>To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. </p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"description": "Limits the results to only the anomaly detection models that are associated with the specified namespace.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"description": "Limits the results to only the anomaly detection models that are associated with the specified metric name. If there are multiple metrics with this name in different namespaces that have anomaly detection models, they're all returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "Limits the results to only the anomaly detection models that are associated with the specified metric dimensions. If there are multiple metrics that have these dimensions and have anomaly detection models associated, they're all returned.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Anomaly Detector Types",
			"name": "AnomalyDetectorTypes",
			"description": "The anomaly detector types to request when using <code>DescribeAnomalyDetectorsInput</code>. If empty, defaults to <code>SINGLE_METRIC</code>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AnomalyDetectorTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAnomalyDetectors",
			"type": "options",
			"options": [
				{
					"name": "Describe Anomaly Detectors",
					"value": "DescribeAnomalyDetectors"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAnomalyDetectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAnomalyDetectors",
			"type": "options",
			"options": [
				{
					"name": "Describe Anomaly Detectors",
					"value": "DescribeAnomalyDetectors"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAnomalyDetectors<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Anomaly Detectors"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Include this value, if it was returned by the previous operation, to get the next set of rules.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return in one operation. If you omit this parameter, the default of 500 is used.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Describe Insight Rules",
					"value": "DescribeInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Describe Insight Rules",
					"value": "DescribeInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DisableAlarmActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Alarm Names",
			"name": "AlarmNames",
			"required": true,
			"description": "The names of the alarms.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisableAlarmActions",
			"type": "options",
			"options": [
				{
					"name": "Disable Alarm Actions",
					"value": "DisableAlarmActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisableAlarmActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisableAlarmActions",
			"type": "options",
			"options": [
				{
					"name": "Disable Alarm Actions",
					"value": "DisableAlarmActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisableAlarmActions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DisableInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule Names",
			"name": "RuleNames",
			"required": true,
			"description": "An array of the rule names to disable. If you need to find out the names of your rules, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html\">DescribeInsightRules</a>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisableInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Disable Insight Rules",
					"value": "DisableInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisableInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisableInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Disable Insight Rules",
					"value": "DisableInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisableInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=EnableAlarmActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Alarm Names",
			"name": "AlarmNames",
			"required": true,
			"description": "The names of the alarms.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EnableAlarmActions",
			"type": "options",
			"options": [
				{
					"name": "Enable Alarm Actions",
					"value": "EnableAlarmActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EnableAlarmActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EnableAlarmActions",
			"type": "options",
			"options": [
				{
					"name": "Enable Alarm Actions",
					"value": "EnableAlarmActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EnableAlarmActions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Alarm Actions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=EnableInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Rule Names",
			"name": "RuleNames",
			"required": true,
			"description": "An array of the rule names to enable. If you need to find out the names of your rules, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeInsightRules.html\">DescribeInsightRules</a>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EnableInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Enable Insight Rules",
					"value": "EnableInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EnableInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "EnableInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Enable Insight Rules",
					"value": "EnableInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=EnableInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Enable Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetDashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Name",
			"name": "DashboardName",
			"required": true,
			"description": "The name of the dashboard to be described.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DashboardName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetDashboard",
			"type": "options",
			"options": [
				{
					"name": "Get Dashboard",
					"value": "GetDashboard"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetDashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetDashboard",
			"type": "options",
			"options": [
				{
					"name": "Get Dashboard",
					"value": "GetDashboard"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetDashboard<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Dashboard"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetInsightRuleReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Rule Name",
			"name": "RuleName",
			"required": true,
			"description": "The name of the rule that you want to see data from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"required": true,
			"description": "The start time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"required": true,
			"description": "The end time of the data to use in the report. When used in a raw HTTP Query API, it is formatted as <code>yyyy-MM-dd'T'HH:mm:ss</code>. For example, <code>2019-07-01T23:59:59</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "Period",
			"required": true,
			"description": "The period, in seconds, to use for the statistics in the <code>InsightRuleMetricDatapoint</code> results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Max Contributor Count",
			"name": "MaxContributorCount",
			"description": "The maximum number of contributors to include in the report. The range is 1 to 100. If you omit this, the default of 10 is used.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxContributorCount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Metrics",
			"name": "Metrics",
			"description": "<p>Specifies which metrics to use for aggregation of contributor values for the report. You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>UniqueContributors</code> -- the number of unique contributors for each data point.</p> </li> <li> <p> <code>MaxContributorValue</code> -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph.</p> <p>If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's <code>Value</code>, during that period.</p> </li> <li> <p> <code>SampleCount</code> -- the number of data points matched by the rule.</p> </li> <li> <p> <code>Sum</code> -- the sum of the values from all contributors during the time period represented by that data point.</p> </li> <li> <p> <code>Minimum</code> -- the minimum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Maximum</code> -- the maximum value from a single observation during the time period represented by that data point.</p> </li> <li> <p> <code>Average</code> -- the average value from all contributors during the time period represented by that data point.</p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Metrics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "OrderBy",
			"description": "Determines what statistic to use to rank the contributors. Valid values are SUM and MAXIMUM.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OrderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetInsightRuleReport",
			"type": "options",
			"options": [
				{
					"name": "Get Insight Rule Report",
					"value": "GetInsightRuleReport"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetInsightRuleReport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetInsightRuleReport",
			"type": "options",
			"options": [
				{
					"name": "Get Insight Rule Report",
					"value": "GetInsightRuleReport"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetInsightRuleReport<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Insight Rule Report"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Metric Data Queries",
			"name": "MetricDataQueries",
			"required": true,
			"description": "The metric queries to be returned. A single <code>GetMetricData</code> call can include as many as 500 <code>MetricDataQuery</code> structures. Each of these structures can specify either a metric to retrieve, a Metrics Insights query, or a math expression to perform on retrieved data. ",
			"default": "[\n  {\n    \"MetricStat\": {},\n    \"Expression\": {},\n    \"Label\": {},\n    \"ReturnData\": {},\n    \"Period\": {},\n    \"AccountId\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricDataQueries",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"required": true,
			"description": "<p>The time stamp indicating the earliest data to be returned.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. </p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>StartTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>StartTime</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"required": true,
			"description": "<p>The time stamp indicating the latest data to be returned.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp.</p> <p>For better performance, specify <code>StartTime</code> and <code>EndTime</code> values that align with the value of the metric's <code>Period</code> and sync up with the beginning and end of an hour. For example, if the <code>Period</code> of a metric is 5 minutes, specifying 12:05 or 12:30 as <code>EndTime</code> can get a faster response from CloudWatch than setting 12:07 or 12:29 as the <code>EndTime</code>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Include this value, if it was returned by the previous <code>GetMetricData</code> operation, to get the next set of data points.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Scan By",
			"name": "ScanBy",
			"description": "The order in which data points should be returned. <code>TimestampDescending</code> returns the newest data first and paginates when the <code>MaxDatapoints</code> limit is reached. <code>TimestampAscending</code> returns the oldest data first and paginates when the <code>MaxDatapoints</code> limit is reached.",
			"default": "TimestampDescending",
			"type": "options",
			"options": [
				{
					"name": "Timestamp Descending",
					"value": "TimestampDescending"
				},
				{
					"name": "Timestamp Ascending",
					"value": "TimestampAscending"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ScanBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Datapoints",
			"name": "MaxDatapoints",
			"description": "The maximum number of data points the request should return before paginating. If you omit this, the default of 100,800 is used.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxDatapoints",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Label Options",
			"name": "LabelOptions",
			"description": "This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels of returned data display the correct time for your time zone. ",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "LabelOptions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricData",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Data",
					"value": "GetMetricData"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Datapoints",
			"name": "MaxDatapoints",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxDatapoints",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricData",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Data",
					"value": "GetMetricData"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricData<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetMetricStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"required": true,
			"description": "The namespace of the metric, with or without spaces.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"required": true,
			"description": "The name of the metric, with or without spaces.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The dimensions. If the metric contains multiple dimensions, you must include a value for each dimension. CloudWatch treats each unique combination of dimensions as a separate metric. If a specific combination of dimensions was not published, you can't retrieve statistics for it. You must specify the same dimensions that were used when the metrics were created. For an example, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#dimension-combinations\">Dimension Combinations</a> in the <i>Amazon CloudWatch User Guide</i>. For more information about specifying dimensions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html\">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"required": true,
			"description": "<p>The time stamp that determines the first data point to return. Start times are evaluated relative to the time that CloudWatch receives the request.</p> <p>The value specified is inclusive; results include data points with the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-03T23:00:00Z).</p> <p>CloudWatch rounds the specified time stamp as follows:</p> <ul> <li> <p>Start time less than 15 days ago - Round down to the nearest whole minute. For example, 12:32:34 is rounded down to 12:32:00.</p> </li> <li> <p>Start time between 15 and 63 days ago - Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to 12:30:00.</p> </li> <li> <p>Start time greater than 63 days ago - Round down to the nearest 1-hour clock interval. For example, 12:32:34 is rounded down to 12:00:00.</p> </li> </ul> <p>If you set <code>Period</code> to 5, 10, or 30, the start time of your request is rounded down to the nearest time that corresponds to even 5-, 10-, or 30-second divisions of a minute. For example, if you make a query at (HH:mm:ss) 01:05:23 for the previous 10-second period, the start time of your request is rounded down and you receive data from 01:05:10 to 01:05:20. If you make a query at 15:07:17 for the previous 5 minutes of data, using a period of 5 seconds, you receive data timestamped between 15:02:15 and 15:07:15. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"required": true,
			"description": "<p>The time stamp that determines the last data point to return.</p> <p>The value specified is exclusive; results include data points up to the specified time stamp. In a raw HTTP query, the time stamp must be in ISO 8601 UTC format (for example, 2016-10-10T23:00:00Z).</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "Period",
			"required": true,
			"description": "<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Statistics",
			"name": "Statistics",
			"description": "The metric statistics, other than percentile. For percentile statistics, use <code>ExtendedStatistics</code>. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Statistics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Extended Statistics",
			"name": "ExtendedStatistics",
			"description": "The percentile statistics. Specify values between p0.0 and p100. When calling <code>GetMetricStatistics</code>, you must specify either <code>Statistics</code> or <code>ExtendedStatistics</code>, but not both. Percentile statistics are not available for metrics when any of the metric values are negative numbers.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExtendedStatistics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Unit",
			"name": "Unit",
			"description": "The unit for a given metric. If you omit <code>Unit</code>, all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.",
			"default": "Seconds",
			"type": "options",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Unit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricStatistics",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Statistics",
					"value": "GetMetricStatistics"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricStatistics",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Statistics",
					"value": "GetMetricStatistics"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricStatistics<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the metric stream to retrieve information about.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Stream",
					"value": "GetMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Stream",
					"value": "GetMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricStream<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=GetMetricWidgetImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Metric Widget",
			"name": "MetricWidget",
			"required": true,
			"description": "<p>A JSON string that defines the bitmap graph to be retrieved. The string includes the metrics to include in the graph, statistics, annotations, title, axis limits, and so on. You can include only one <code>MetricWidget</code> parameter in each <code>GetMetricWidgetImage</code> call.</p> <p>For more information about the syntax of <code>MetricWidget</code> see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Metric-Widget-Structure.html\">GetMetricWidgetImage: Metric Widget Structure and Syntax</a>.</p> <p>If any metric on the graph could not load all the requested data points, an orange triangle with an exclamation point appears next to the graph legend.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricWidget",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Output Format",
			"name": "OutputFormat",
			"description": "<p>The format of the resulting image. Only PNG images are supported.</p> <p>The default is <code>png</code>. If you specify <code>png</code>, the API returns an HTTP response with the content-type set to <code>text/xml</code>. The image data is in a <code>MetricWidgetImage</code> field. For example:</p> <p> <code> &lt;GetMetricWidgetImageResponse xmlns=&lt;URLstring&gt;&gt;</code> </p> <p> <code> &lt;GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;MetricWidgetImage&gt;</code> </p> <p> <code> iVBORw0KGgoAAAANSUhEUgAAAlgAAAGQEAYAAAAip...</code> </p> <p> <code> &lt;/MetricWidgetImage&gt;</code> </p> <p> <code> &lt;/GetMetricWidgetImageResult&gt;</code> </p> <p> <code> &lt;ResponseMetadata&gt;</code> </p> <p> <code> &lt;RequestId&gt;6f0d4192-4d42-11e8-82c1-f539a07e0e3b&lt;/RequestId&gt;</code> </p> <p> <code> &lt;/ResponseMetadata&gt;</code> </p> <p> <code>&lt;/GetMetricWidgetImageResponse&gt;</code> </p> <p>The <code>image/png</code> setting is intended only for custom HTTP requests. For most use cases, and all actions using an Amazon Web Services SDK, you should use <code>png</code>. If you specify <code>image/png</code>, the HTTP response has a content-type set to <code>image/png</code>, and the body of the response is a PNG image. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OutputFormat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricWidgetImage",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Widget Image",
					"value": "GetMetricWidgetImage"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricWidgetImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetMetricWidgetImage",
			"type": "options",
			"options": [
				{
					"name": "Get Metric Widget Image",
					"value": "GetMetricWidgetImage"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=GetMetricWidgetImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Metric Widget Image"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListDashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Name Prefix",
			"name": "DashboardNamePrefix",
			"description": "If you specify this parameter, only the dashboards with names starting with the specified string are listed. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, \".\", \"-\", and \"_\". ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DashboardNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The token returned by a previous call to indicate that there is more data available.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListDashboards",
			"type": "options",
			"options": [
				{
					"name": "List Dashboards",
					"value": "ListDashboards"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListDashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListDashboards",
			"type": "options",
			"options": [
				{
					"name": "List Dashboards",
					"value": "ListDashboards"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListDashboards<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Dashboards"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListManagedInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"required": true,
			"description": " The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": " Include this value to get the next set of rules if the value was returned by the previous operation. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": " The maximum number of results to return in one operation. If you omit this parameter, the default number is used. The default number is <code>100</code>. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListManagedInsightRules",
			"type": "options",
			"options": [
				{
					"name": "List Managed Insight Rules",
					"value": "ListManagedInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListManagedInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListManagedInsightRules",
			"type": "options",
			"options": [
				{
					"name": "List Managed Insight Rules",
					"value": "ListManagedInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListManagedInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Include this value, if it was returned by the previous call, to get the next set of metric streams.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return in one operation.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "List Metric Streams",
					"value": "ListMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "List Metric Streams",
					"value": "ListMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListMetricStreams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListMetrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"description": "The metric namespace to filter against. Only the namespace that matches exactly will be returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"description": "The name of the metric to filter against. Only the metrics with names that match exactly will be returned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The dimensions to filter against. Only the dimensions that match exactly will be returned.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The token returned by a previous call to indicate that there is more data available.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Recently Active",
			"name": "RecentlyActive",
			"description": "<p>To filter the results to show only metrics that have had data points published in the past three hours, specify this parameter with a value of <code>PT3H</code>. This is the only valid value for this parameter.</p> <p>The results that are returned are an approximation of the value you specify. There is a low probability that the returned results include metrics with last published data as much as 40 minutes more than the specified time interval.</p>",
			"default": "PT3H",
			"type": "options",
			"options": [
				{
					"name": "PT 3 H",
					"value": "PT3H"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "RecentlyActive",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Include Linked Accounts",
			"name": "IncludeLinkedAccounts",
			"description": "<p>If you are using this operation in a monitoring account, specify <code>true</code> to include metrics from source accounts in the returned data.</p> <p>The default is <code>false</code>.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeLinkedAccounts",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Owning Account",
			"name": "OwningAccount",
			"description": "When you use this operation in a monitoring account, use this field to return metrics only from one source account. To do so, specify that source account ID in this field, and also specify <code>true</code> for <code>IncludeLinkedAccounts</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OwningAccount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListMetrics",
			"type": "options",
			"options": [
				{
					"name": "List Metrics",
					"value": "ListMetrics"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Metrics"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListMetrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListMetrics",
			"type": "options",
			"options": [
				{
					"name": "List Metrics",
					"value": "ListMetrics"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListMetrics<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Metrics"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"required": true,
			"description": "<p>The ARN of the CloudWatch resource that you want to view tags for.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies\"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutAnomalyDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"description": "The namespace of the metric to create the anomaly detection model for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"description": "The name of the metric to create the anomaly detection model for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The metric dimensions to create the anomaly detection model for.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Stat",
			"name": "Stat",
			"description": "The statistic to use for the metric and the anomaly detection model.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Stat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "Configuration",
			"description": "<p>The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude when training and updating the model. You can specify as many as 10 time ranges.</p> <p>The configuration can also include the time zone to use for the metric.</p>",
			"default": "{\n  \"ExcludedTimeRanges\": [\n    {\n      \"StartTime\": {},\n      \"EndTime\": {}\n    }\n  ],\n  \"MetricTimezone\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Configuration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Single Metric Anomaly Detector",
			"name": "SingleMetricAnomalyDetector",
			"description": "<p>A single metric anomaly detector to be created.</p> <p>When using <code>SingleMetricAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>MetricMatchAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the single metric anomaly detector attributes as part of the property <code>SingleMetricAnomalyDetector</code>.</p>",
			"default": "{\n  \"MetricName\": {},\n  \"Dimensions\": {},\n  \"Stat\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SingleMetricAnomalyDetector",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Metric Math Anomaly Detector",
			"name": "MetricMathAnomalyDetector",
			"description": "<p>The metric math anomaly detector to be created.</p> <p>When using <code>MetricMathAnomalyDetector</code>, you cannot include the following parameters in the same operation:</p> <ul> <li> <p> <code>Dimensions</code> </p> </li> <li> <p> <code>MetricName</code> </p> </li> <li> <p> <code>Namespace</code> </p> </li> <li> <p> <code>Stat</code> </p> </li> <li> <p>the <code>SingleMetricAnomalyDetector</code> parameters of <code>PutAnomalyDetectorInput</code> </p> </li> </ul> <p>Instead, specify the metric math anomaly detector attributes as part of the property <code>MetricMathAnomalyDetector</code>.</p>",
			"default": "{\n  \"MetricDataQueries\": [\n    {\n      \"Id\": {},\n      \"MetricStat\": {},\n      \"Expression\": {},\n      \"Label\": {},\n      \"ReturnData\": {},\n      \"Period\": {},\n      \"AccountId\": {}\n    }\n  ]\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricMathAnomalyDetector",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutAnomalyDetector",
			"type": "options",
			"options": [
				{
					"name": "Put Anomaly Detector",
					"value": "PutAnomalyDetector"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutAnomalyDetector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutAnomalyDetector",
			"type": "options",
			"options": [
				{
					"name": "Put Anomaly Detector",
					"value": "PutAnomalyDetector"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutAnomalyDetector<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Anomaly Detector"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutCompositeAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Actions Enabled",
			"name": "ActionsEnabled",
			"description": "Indicates whether actions should be executed during any changes to the alarm state of the composite alarm. The default is <code>TRUE</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Actions",
			"name": "AlarmActions",
			"description": "<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> | <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i> </code> </p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Description",
			"name": "AlarmDescription",
			"description": "The description for the composite alarm.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmDescription",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name",
			"name": "AlarmName",
			"required": true,
			"description": "The name for the composite alarm. This name must be unique within the Region.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Rule",
			"name": "AlarmRule",
			"required": true,
			"description": "<p>An expression that specifies which other alarms are to be evaluated to determine this composite alarm's state. For each alarm that you reference, you designate a function that specifies whether that alarm needs to be in ALARM state, OK state, or INSUFFICIENT_DATA state. You can use operators (AND, OR and NOT) to combine multiple functions in a single expression. You can use parenthesis to logically group the functions in your expression.</p> <p>You can use either alarm names or ARNs to reference the other alarms that are to be evaluated.</p> <p>Functions can include the following:</p> <ul> <li> <p> <code>ALARM(\"<i>alarm-name</i> or <i>alarm-ARN</i>\")</code> is TRUE if the named alarm is in ALARM state.</p> </li> <li> <p> <code>OK(\"<i>alarm-name</i> or <i>alarm-ARN</i>\")</code> is TRUE if the named alarm is in OK state.</p> </li> <li> <p> <code>INSUFFICIENT_DATA(\"<i>alarm-name</i> or <i>alarm-ARN</i>\")</code> is TRUE if the named alarm is in INSUFFICIENT_DATA state.</p> </li> <li> <p> <code>TRUE</code> always evaluates to TRUE.</p> </li> <li> <p> <code>FALSE</code> always evaluates to FALSE.</p> </li> </ul> <p>TRUE and FALSE are useful for testing a complex <code>AlarmRule</code> structure, and for testing your alarm actions.</p> <p>Alarm names specified in <code>AlarmRule</code> can be surrounded with double-quotes (\"), but do not have to be.</p> <p>The following are some examples of <code>AlarmRule</code>:</p> <ul> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND ALARM(DiskReadOpsTooHigh)</code> specifies that the composite alarm goes into ALARM state only if both CPUUtilizationTooHigh and DiskReadOpsTooHigh alarms are in ALARM state.</p> </li> <li> <p> <code>ALARM(CPUUtilizationTooHigh) AND NOT ALARM(DeploymentInProgress)</code> specifies that the alarm goes to ALARM state if CPUUtilizationTooHigh is in ALARM state and DeploymentInProgress is not in ALARM state. This example reduces alarm noise during a known deployment window.</p> </li> <li> <p> <code>(ALARM(CPUUtilizationTooHigh) OR ALARM(DiskReadOpsTooHigh)) AND OK(NetworkOutTooHigh)</code> goes into ALARM state if CPUUtilizationTooHigh OR DiskReadOpsTooHigh is in ALARM state, and if NetworkOutTooHigh is in OK state. This provides another example of using a composite alarm to prevent noise. This rule ensures that you are not notified with an alarm action on high CPU or disk usage if a known network problem is also occurring.</p> </li> </ul> <p>The <code>AlarmRule</code> can specify as many as 100 \"children\" alarms. The <code>AlarmRule</code> expression can have as many as 500 elements. Elements are child alarms, TRUE or FALSE statements, and parentheses.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmRule",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Insufficient Data Actions",
			"name": "InsufficientDataActions",
			"description": "<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "InsufficientDataActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "OK Actions",
			"name": "OKActions",
			"description": "<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN).</p> <p>Valid Values: <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i> </code> </p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OKActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>A list of key-value pairs to associate with the composite alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Actions Suppressor",
			"name": "ActionsSuppressor",
			"description": " Actions will be suppressed if the suppressor alarm is in the <code>ALARM</code> state. <code>ActionsSuppressor</code> can be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionsSuppressor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Actions Suppressor Wait Period",
			"name": "ActionsSuppressorWaitPeriod",
			"description": "<p> The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>WaitPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionsSuppressorWaitPeriod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Actions Suppressor Extension Period",
			"name": "ActionsSuppressorExtensionPeriod",
			"description": "<p> The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of the <code>ALARM</code> state. After this time, the composite alarm performs its actions. </p> <important> <p> <code>ExtensionPeriod</code> is required only when <code>ActionsSuppressor</code> is specified. </p> </important>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionsSuppressorExtensionPeriod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutCompositeAlarm",
			"type": "options",
			"options": [
				{
					"name": "Put Composite Alarm",
					"value": "PutCompositeAlarm"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutCompositeAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutCompositeAlarm",
			"type": "options",
			"options": [
				{
					"name": "Put Composite Alarm",
					"value": "PutCompositeAlarm"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutCompositeAlarm<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Composite Alarm"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutDashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Name",
			"name": "DashboardName",
			"required": true,
			"description": "The name of the dashboard. If a dashboard with this name already exists, this call modifies that dashboard, replacing its current contents. Otherwise, a new dashboard is created. The maximum length is 255, and valid characters are A-Z, a-z, 0-9, \"-\", and \"_\". This parameter is required.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DashboardName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Dashboard Body",
			"name": "DashboardBody",
			"required": true,
			"description": "<p>The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard. This parameter is required.</p> <p>For more information about the syntax, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/CloudWatch-Dashboard-Body-Structure.html\">Dashboard Body Structure and Syntax</a>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DashboardBody",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutDashboard",
			"type": "options",
			"options": [
				{
					"name": "Put Dashboard",
					"value": "PutDashboard"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutDashboard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutDashboard",
			"type": "options",
			"options": [
				{
					"name": "Put Dashboard",
					"value": "PutDashboard"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutDashboard<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Dashboard"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutInsightRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Name",
			"name": "RuleName",
			"required": true,
			"description": "A unique name for the rule.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule State",
			"name": "RuleState",
			"description": "The state of the rule. Valid values are ENABLED and DISABLED.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleState",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Definition",
			"name": "RuleDefinition",
			"required": true,
			"description": "The definition of the rule, as a JSON object. For details on the valid syntax, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-RuleSyntax.html\">Contributor Insights Rule Syntax</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RuleDefinition",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>A list of key-value pairs to associate with the Contributor Insights rule. You can associate as many as 50 tags with a rule.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p> <p>To be able to associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission.</p> <p>If you are using this operation to update an existing Contributor Insights rule, any tags you specify in this parameter are ignored. To change the tags of an existing rule, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html\">TagResource</a>.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutInsightRule",
			"type": "options",
			"options": [
				{
					"name": "Put Insight Rule",
					"value": "PutInsightRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutInsightRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutInsightRule",
			"type": "options",
			"options": [
				{
					"name": "Put Insight Rule",
					"value": "PutInsightRule"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutInsightRule<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Insight Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutManagedInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Managed Rules",
			"name": "ManagedRules",
			"required": true,
			"description": " A list of <code>ManagedRules</code> to enable. ",
			"default": "[\n  {\n    \"ResourceARN\": {},\n    \"Tags\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ManagedRules",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutManagedInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Put Managed Insight Rules",
					"value": "PutManagedInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutManagedInsightRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutManagedInsightRules",
			"type": "options",
			"options": [
				{
					"name": "Put Managed Insight Rules",
					"value": "PutManagedInsightRules"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutManagedInsightRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Managed Insight Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutMetricAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name",
			"name": "AlarmName",
			"required": true,
			"description": "<p>The name for the alarm. This name must be unique within the Region.</p> <p>The name must contain only UTF-8 characters, and can't contain ASCII control characters</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Description",
			"name": "AlarmDescription",
			"description": "The description for the alarm.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmDescription",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Actions Enabled",
			"name": "ActionsEnabled",
			"description": "Indicates whether actions should be executed during any changes to the alarm state. The default is <code>TRUE</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionsEnabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "OK Actions",
			"name": "OKActions",
			"description": "<p>The actions to execute when this alarm transitions to an <code>OK</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSN notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OKActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Alarm Actions",
			"name": "AlarmActions",
			"description": "<p>The actions to execute when this alarm transitions to the <code>ALARM</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSN notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Insufficient Data Actions",
			"name": "InsufficientDataActions",
			"description": "<p>The actions to execute when this alarm transitions to the <code>INSUFFICIENT_DATA</code> state from any other state. Each action is specified as an Amazon Resource Name (ARN). Valid values:</p> <p> <b>EC2 actions:</b> </p> <ul> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:stop</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:terminate</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:reboot</code> </p> </li> <li> <p> <code>arn:aws:automate:<i>region</i>:ec2:recover</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Stop/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Terminate/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Reboot/1.0</code> </p> </li> <li> <p> <code>arn:aws:swf:<i>region</i>:<i>account-id</i>:action/actions/AWS_EC2.InstanceId.Recover/1.0</code> </p> </li> </ul> <p> <b>Autoscaling action:</b> </p> <ul> <li> <p> <code>arn:aws:autoscaling:<i>region</i>:<i>account-id</i>:scalingPolicy:<i>policy-id</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSN notification action:</b> </p> <ul> <li> <p> <code>arn:aws:sns:<i>region</i>:<i>account-id</i>:<i>sns-topic-name</i>:autoScalingGroupName/<i>group-friendly-name</i>:policyName/<i>policy-friendly-name</i> </code> </p> </li> </ul> <p> <b>SSM integration actions:</b> </p> <ul> <li> <p> <code>arn:aws:ssm:<i>region</i>:<i>account-id</i>:opsitem:<i>severity</i>#CATEGORY=<i>category-name</i> </code> </p> </li> <li> <p> <code>arn:aws:ssm-incidents::<i>account-id</i>:responseplan/<i>response-plan-name</i> </code> </p> </li> </ul>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "InsufficientDataActions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Metric Name",
			"name": "MetricName",
			"description": "<p>The name for the metric associated with the alarm. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>If you are creating an alarm based on a math expression, you cannot specify this parameter, or any of the <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters. Instead, you specify all this information in the <code>Metrics</code> array.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"description": "The namespace for the metric associated specified in <code>MetricName</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Statistic",
			"name": "Statistic",
			"description": "The statistic for the metric specified in <code>MetricName</code>, other than percentile. For percentile statistics, use <code>ExtendedStatistic</code>. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.",
			"default": "SampleCount",
			"type": "options",
			"options": [
				{
					"name": "Sample Count",
					"value": "SampleCount"
				},
				{
					"name": "Average",
					"value": "Average"
				},
				{
					"name": "Sum",
					"value": "Sum"
				},
				{
					"name": "Minimum",
					"value": "Minimum"
				},
				{
					"name": "Maximum",
					"value": "Maximum"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Statistic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Extended Statistic",
			"name": "ExtendedStatistic",
			"description": "The percentile statistic for the metric specified in <code>MetricName</code>. Specify a value between p0.0 and p100. When you call <code>PutMetricAlarm</code> and specify a <code>MetricName</code>, you must specify either <code>Statistic</code> or <code>ExtendedStatistic,</code> but not both.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExtendedStatistic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "Dimensions",
			"description": "The dimensions for the metric specified in <code>MetricName</code>.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Dimensions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "Period",
			"description": "<p>The length, in seconds, used each time the metric specified in <code>MetricName</code> is evaluated. Valid values are 10, 30, and any multiple of 60.</p> <p> <code>Period</code> is required for alarms based on static thresholds. If you are creating an alarm based on a metric math expression, you specify the period for each metric within the objects in the <code>Metrics</code> array.</p> <p>Be sure to specify 10 or 30 only for metrics that are stored by a <code>PutMetricData</code> call with a <code>StorageResolution</code> of 1. If you specify a period of 10 or 30 for a metric that does not have sub-minute resolution, the alarm still attempts to gather data at the period rate that you specify. In this case, it does not receive data for the attempts that do not correspond to a one-minute data resolution, and the alarm might often lapse into INSUFFICENT_DATA status. Specifying 10 or 30 also sets this alarm as a high-resolution alarm, which has a higher charge than other alarms. For more information about pricing, see <a href=\"https://aws.amazon.com/cloudwatch/pricing/\">Amazon CloudWatch Pricing</a>.</p> <p>An alarm's total current evaluation period can be no longer than one day, so <code>Period</code> multiplied by <code>EvaluationPeriods</code> cannot be more than 86,400 seconds.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Unit",
			"name": "Unit",
			"description": "<p>The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn metric are Bytes because NetworkIn tracks the number of bytes that an instance receives on all network interfaces. You can also specify a unit when you create a custom metric. Units help provide conceptual meaning to your data. Metric data points that specify a unit of measure, such as Percent, are aggregated separately.</p> <p>If you don't specify <code>Unit</code>, CloudWatch retrieves all unit types that have been published for the metric and attempts to evaluate the alarm. Usually, metrics are published with only one unit, so the alarm works as intended.</p> <p>However, if the metric is published with multiple types of units and you don't specify a unit, the alarm's behavior is not defined and it behaves unpredictably.</p> <p>We recommend omitting <code>Unit</code> so that you don't inadvertently specify an incorrect unit that is not published for this metric. Doing so causes the alarm to be stuck in the <code>INSUFFICIENT DATA</code> state.</p>",
			"default": "Seconds",
			"type": "options",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Unit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Evaluation Periods",
			"name": "EvaluationPeriods",
			"required": true,
			"description": "<p>The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an \"M out of N\" alarm, this value is the N.</p> <p>An alarm's total current evaluation period can be no longer than one day, so this number multiplied by <code>Period</code> cannot be more than 86,400 seconds.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "EvaluationPeriods",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Datapoints To Alarm",
			"name": "DatapointsToAlarm",
			"description": "The number of data points that must be breaching to trigger the alarm. This is used only if you are setting an \"M out of N\" alarm. In that case, this value is the M. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation\">Evaluating an Alarm</a> in the <i>Amazon CloudWatch User Guide</i>.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "DatapointsToAlarm",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Threshold",
			"name": "Threshold",
			"description": "<p>The value against which the specified statistic is compared.</p> <p>This parameter is required for alarms based on static thresholds, but should not be used for alarms based on anomaly detection models.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Threshold",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Comparison Operator",
			"name": "ComparisonOperator",
			"required": true,
			"description": "<p> The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.</p> <p>The values <code>LessThanLowerOrGreaterThanUpperThreshold</code>, <code>LessThanLowerThreshold</code>, and <code>GreaterThanUpperThreshold</code> are used only for alarms based on anomaly detection models.</p>",
			"default": "GreaterThanOrEqualToThreshold",
			"type": "options",
			"options": [
				{
					"name": "Greater Than Or Equal To Threshold",
					"value": "GreaterThanOrEqualToThreshold"
				},
				{
					"name": "Greater Than Threshold",
					"value": "GreaterThanThreshold"
				},
				{
					"name": "Less Than Threshold",
					"value": "LessThanThreshold"
				},
				{
					"name": "Less Than Or Equal To Threshold",
					"value": "LessThanOrEqualToThreshold"
				},
				{
					"name": "Less Than Lower Or Greater Than Upper Threshold",
					"value": "LessThanLowerOrGreaterThanUpperThreshold"
				},
				{
					"name": "Less Than Lower Threshold",
					"value": "LessThanLowerThreshold"
				},
				{
					"name": "Greater Than Upper Threshold",
					"value": "GreaterThanUpperThreshold"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ComparisonOperator",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Treat Missing Data",
			"name": "TreatMissingData",
			"description": "<p> Sets how this alarm is to handle missing data points. If <code>TreatMissingData</code> is omitted, the default behavior of <code>missing</code> is used. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data\">Configuring How CloudWatch Alarms Treats Missing Data</a>.</p> <p>Valid Values: <code>breaching | notBreaching | ignore | missing</code> </p> <note> <p>Alarms that evaluate metrics in the <code>AWS/DynamoDB</code> namespace always <code>ignore</code> missing data even if you choose a different option for <code>TreatMissingData</code>. When an <code>AWS/DynamoDB</code> metric has missing data, alarms that evaluate that metric remain in their current state.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TreatMissingData",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Evaluate Low Sample Count Percentile",
			"name": "EvaluateLowSampleCountPercentile",
			"description": "<p> Used only for alarms based on percentiles. If you specify <code>ignore</code>, the alarm state does not change during periods with too few data points to be statistically significant. If you specify <code>evaluate</code> or omit this parameter, the alarm is always evaluated and possibly changes state no matter how many data points are available. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#percentiles-with-low-samples\">Percentile-Based CloudWatch Alarms and Low Data Samples</a>.</p> <p>Valid Values: <code>evaluate | ignore</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EvaluateLowSampleCountPercentile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Metrics",
			"name": "Metrics",
			"description": "<p>An array of <code>MetricDataQuery</code> structures that enable you to create an alarm based on the result of a metric math expression. For each <code>PutMetricAlarm</code> operation, you must specify either <code>MetricName</code> or a <code>Metrics</code> array.</p> <p>Each item in the <code>Metrics</code> array either retrieves a metric or performs a math expression.</p> <p>One item in the <code>Metrics</code> array is the expression that the alarm watches. You designate this expression by setting <code>ReturnData</code> to true for this object in the array. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDataQuery.html\">MetricDataQuery</a>.</p> <p>If you use the <code>Metrics</code> parameter, you cannot include the <code>MetricName</code>, <code>Dimensions</code>, <code>Period</code>, <code>Namespace</code>, <code>Statistic</code>, or <code>ExtendedStatistic</code> parameters of <code>PutMetricAlarm</code> in the same operation. Instead, you retrieve the metrics you are using in your math expression as part of the <code>Metrics</code> array.</p>",
			"default": "[\n  {\n    \"MetricStat\": {},\n    \"Expression\": {},\n    \"Label\": {},\n    \"ReturnData\": {},\n    \"Period\": {},\n    \"AccountId\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Metrics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>If you are using this operation to update an existing alarm, any tags you specify in this parameter are ignored. To change the tags of an existing alarm, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html\">TagResource</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html\">UntagResource</a>.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Threshold Metric ID",
			"name": "ThresholdMetricId",
			"description": "<p>If this is an alarm based on an anomaly detection model, make this value match the ID of the <code>ANOMALY_DETECTION_BAND</code> function.</p> <p>For an example of how to use this parameter, see the <b>Anomaly Detection Model Alarm</b> example on this page.</p> <p>If your alarm uses this parameter, it cannot have Auto Scaling actions.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ThresholdMetricId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricAlarm",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Alarm",
					"value": "PutMetricAlarm"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricAlarm",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Alarm",
					"value": "PutMetricAlarm"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricAlarm<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Alarm"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Namespace",
			"name": "Namespace",
			"required": true,
			"description": "<p>The namespace for the metric data. You can use ASCII characters for the namespace, except for control characters which are not supported.</p> <p>To avoid conflicts with Amazon Web Services service namespaces, you should not specify a namespace that begins with <code>AWS/</code> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Namespace",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Metric Data",
			"name": "MetricData",
			"required": true,
			"description": "The data for the metric. The array can include no more than 1000 metrics per call.",
			"default": "[\n  {\n    \"Dimensions\": {},\n    \"Timestamp\": {},\n    \"Value\": {},\n    \"StatisticValues\": {},\n    \"Values\": {},\n    \"Counts\": {},\n    \"Unit\": {},\n    \"StorageResolution\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "MetricData",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricData",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Data",
					"value": "PutMetricData"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricData",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Data",
					"value": "PutMetricData"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricData<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Data"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=PutMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "<p>If you are creating a new metric stream, this is the name for the new stream. The name must be different than the names of other metric streams in this account and Region.</p> <p>If you are updating a metric stream, specify the name of that stream here.</p> <p>Valid characters are A-Z, a-z, 0-9, \"-\" and \"_\".</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Include Filters",
			"name": "IncludeFilters",
			"description": "<p>If you specify this parameter, the stream sends only the metrics from the metric namespaces that you specify here.</p> <p>You cannot include <code>IncludeFilters</code> and <code>ExcludeFilters</code> in the same operation.</p>",
			"default": "[\n  {}\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeFilters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Exclude Filters",
			"name": "ExcludeFilters",
			"description": "<p>If you specify this parameter, the stream sends metrics from all metric namespaces except for the namespaces that you specify here.</p> <p>You cannot include <code>ExcludeFilters</code> and <code>IncludeFilters</code> in the same operation.</p>",
			"default": "[\n  {}\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ExcludeFilters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Firehose Arn",
			"name": "FirehoseArn",
			"required": true,
			"description": "The ARN of the Amazon Kinesis Data Firehose delivery stream to use for this metric stream. This Amazon Kinesis Data Firehose delivery stream must already exist and must be in the same account as the metric stream.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "FirehoseArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "RoleArn",
			"required": true,
			"description": "<p>The ARN of an IAM role that this metric stream will use to access Amazon Kinesis Data Firehose resources. This IAM role must already exist and must be in the same account as the metric stream. This IAM role must include the following permissions:</p> <ul> <li> <p>firehose:PutRecord</p> </li> <li> <p>firehose:PutRecordBatch</p> </li> </ul>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RoleArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Output Format",
			"name": "OutputFormat",
			"required": true,
			"description": "The output format for the stream. Valid values are <code>json</code> and <code>opentelemetry0.7</code>. For more information about metric stream output formats, see <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-metric-streams-formats.html\"> Metric streams output formats</a>.",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "Opentelemetry 0 7",
					"value": "opentelemetry0.7"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "OutputFormat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>A list of key-value pairs to associate with the metric stream. You can associate as many as 50 tags with a metric stream.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>You can use this parameter only when you are creating a new metric stream. If you are using this operation to update an existing metric stream, any tags you specify in this parameter are ignored. To change the tags of an existing metric stream, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_TagResource.html\">TagResource</a> or <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_UntagResource.html\">UntagResource</a>.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Statistics Configurations",
			"name": "StatisticsConfigurations",
			"description": "<p>By default, a metric stream always sends the <code>MAX</code>, <code>MIN</code>, <code>SUM</code>, and <code>SAMPLECOUNT</code> statistics for each metric that is streamed. You can use this parameter to have the metric stream also send additional statistics in the stream. This array can have up to 100 members.</p> <p>For each entry in this array, you specify one or more metrics and the list of additional statistics to stream for those metrics. The additional statistics that you can stream depend on the stream's <code>OutputFormat</code>. If the <code>OutputFormat</code> is <code>json</code>, you can stream any additional statistic that is supported by CloudWatch, listed in <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html.html\"> CloudWatch statistics definitions</a>. If the <code>OutputFormat</code> is <code>opentelemetry0.7</code>, you can stream percentile statistics such as p95, p99.9, and so on.</p>",
			"default": "[\n  {\n    \"IncludeMetrics\": [\n      {\n        \"Namespace\": {},\n        \"MetricName\": {}\n      }\n    ],\n    \"AdditionalStatistics\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "StatisticsConfigurations",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Include Linked Accounts Metrics",
			"name": "IncludeLinkedAccountsMetrics",
			"description": "If you are creating a metric stream in a monitoring account, specify <code>true</code> to include metrics from source accounts in the metric stream.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeLinkedAccountsMetrics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Stream",
					"value": "PutMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricStream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "PutMetricStream",
			"type": "options",
			"options": [
				{
					"name": "Put Metric Stream",
					"value": "PutMetricStream"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=PutMetricStream<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Put Metric Stream"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SetAlarmState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name",
			"name": "AlarmName",
			"required": true,
			"description": "The name of the alarm.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "AlarmName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "State Value",
			"name": "StateValue",
			"required": true,
			"description": "The value of the state.",
			"default": "OK",
			"type": "options",
			"options": [
				{
					"name": "OK",
					"value": "OK"
				},
				{
					"name": "ALARM",
					"value": "ALARM"
				},
				{
					"name": "INSUFFICIENT DATA",
					"value": "INSUFFICIENT_DATA"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "StateValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "State Reason",
			"name": "StateReason",
			"required": true,
			"description": "The reason that this alarm is set to this specific state, in text format.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StateReason",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "State Reason Data",
			"name": "StateReasonData",
			"description": "<p>The reason that this alarm is set to this specific state, in JSON format.</p> <p>For SNS or EC2 alarm actions, this is just informational. But for EC2 Auto Scaling or application Auto Scaling alarm actions, the Auto Scaling policy uses the information in this field to take the correct action.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StateReasonData",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetAlarmState",
			"type": "options",
			"options": [
				{
					"name": "Set Alarm State",
					"value": "SetAlarmState"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetAlarmState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SetAlarmState",
			"type": "options",
			"options": [
				{
					"name": "Set Alarm State",
					"value": "SetAlarmState"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SetAlarmState<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Set Alarm State"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=StartMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"required": true,
			"description": "<p>The array of the names of metric streams to start streaming.</p> <p>This is an \"all or nothing\" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will start streaming.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StartMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "Start Metric Streams",
					"value": "StartMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StartMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StartMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "Start Metric Streams",
					"value": "StartMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StartMetricStreams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=StopMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"required": true,
			"description": "<p>The array of the names of metric streams to stop streaming.</p> <p>This is an \"all or nothing\" operation. If you do not have permission to access all of the metric streams that you list here, then none of the streams that you list in the operation will stop streaming.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Names",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "Stop Metric Streams",
					"value": "StopMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopMetricStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "StopMetricStreams",
			"type": "options",
			"options": [
				{
					"name": "Stop Metric Streams",
					"value": "StopMetricStreams"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=StopMetricStreams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Stop Metric Streams"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"required": true,
			"description": "<p>The ARN of the CloudWatch resource that you're adding tags to.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies\"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"required": true,
			"description": "The list of key-value pairs to associate with the alarm.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TagResource",
			"type": "options",
			"options": [
				{
					"name": "Tag Resource",
					"value": "TagResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TagResource",
			"type": "options",
			"options": [
				{
					"name": "Tag Resource",
					"value": "TagResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TagResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"required": true,
			"description": "<p>The ARN of the CloudWatch resource that you're removing tags from.</p> <p>The ARN format of an alarm is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:alarm:<i>alarm-name</i> </code> </p> <p>The ARN format of a Contributor Insights rule is <code>arn:aws:cloudwatch:<i>Region</i>:<i>account-id</i>:insight-rule:<i>insight-rule-name</i> </code> </p> <p>For more information about ARN format, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazoncloudwatch.html#amazoncloudwatch-resources-for-iam-policies\"> Resource Types Defined by Amazon CloudWatch</a> in the <i>Amazon Web Services General Reference</i>.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceARN",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"required": true,
			"description": "The list of tag keys to remove from the resource.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Untag Resource",
					"value": "UntagResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Untag Resource",
					"value": "UntagResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-08-01",
			"type": "options",
			"options": [
				{
					"name": "2010 08 01",
					"value": "2010-08-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UntagResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Untag Resource"
					]
				}
			}
		},
];
