import {
  TrendingUp,
  DollarSign,
  Users,
  Heart,
  Clock,
  Target,
  ArrowUpRight,
  MoreVertical,
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Contributions",
      value: "2,450 €",
      change: "+12.5%",
      icon: DollarSign,
      color: "bg-green-500",
    },
    {
      title: "Campaigns Supported",
      value: "8",
      change: "+2 this month",
      icon: Heart,
      color: "bg-rose-500",
    },
    {
      title: "People Helped",
      value: "1,234",
      change: "+145 this week",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Impact Score",
      value: "94%",
      change: "+5% increase",
      icon: TrendingUp,
      color: "bg-orange-500",
    },
  ];

  const recentCampaigns = [
    {
      title: "Clean Water for Rural Communities",
      category: "Environment",
      raised: "8,500 €",
      goal: "10,000 €",
      progress: 85,
      daysLeft: 12,
      color: "bg-green-500",
    },
    {
      title: "Education Program for Children",
      category: "Education",
      raised: "15,200 €",
      goal: "20,000 €",
      progress: 76,
      daysLeft: 8,
      color: "bg-blue-500",
    },
    {
      title: "Healthcare Support Initiative",
      category: "Health",
      raised: "6,800 €",
      goal: "12,000 €",
      progress: 57,
      daysLeft: 20,
      color: "bg-rose-500",
    },
  ];

  const activities = [
    {
      action: "Contributed to",
      campaign: "Clean Water Project",
      amount: "50 €",
      time: "2 hours ago",
    },
    {
      action: "Shared",
      campaign: "Education for All",
      amount: null,
      time: "5 hours ago",
    },
    {
      action: "Commented on",
      campaign: "Healthcare Initiative",
      amount: null,
      time: "1 day ago",
    },
    {
      action: "Contributed to",
      campaign: "Food Security Program",
      amount: "100 €",
      time: "2 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCF5E9] p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#2D1810] mb-2">
            Welcome back, User! 👋
          </h1>
          <p className="text-[#8E8E8E]">
            Here&apos;s what&apos;s happening with your contributions today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <MoreVertical className="w-5 h-5 text-[#8E8E8E] cursor-pointer" />
              </div>
              <h3 className="text-[#8E8E8E] text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-2xl font-bold text-[#2D1810] mb-2">
                {stat.value}
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Campaigns */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#2D1810]">
                  Active Campaigns
                </h2>
                <button className="text-primary text-sm font-medium hover:underline">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentCampaigns.map((campaign, index) => (
                  <div
                    key={index}
                    className="border border-[#E8E8E8] rounded-xl p-4 hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-[#2D1810] mb-1">
                          {campaign.title}
                        </h3>
                        <span className="text-xs text-[#8E8E8E] bg-[#F6F6F6] px-3 py-1 rounded-full">
                          {campaign.category}
                        </span>
                      </div>
                      <div className="flex items-center text-[#8E8E8E] text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {campaign.daysLeft} days
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-[#2D1810] font-semibold">
                          {campaign.raised}
                        </span>
                        <span className="text-[#8E8E8E]">
                          of {campaign.goal}
                        </span>
                      </div>
                      <div className="w-full bg-[#F1F1F1] rounded-full h-2">
                        <div
                          className={`${campaign.color} h-2 rounded-full transition-all`}
                          style={{ width: `${campaign.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm font-medium text-[#2D1810]">
                        {campaign.progress}% funded
                      </span>
                      <button className="text-primary text-sm font-medium hover:underline">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#2D1810]">
                  Recent Activity
                </h2>
              </div>

              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-[#FFD9C3] rounded-full flex items-center justify-center">
                        {activity.amount ? (
                          <DollarSign className="w-5 h-5 text-primary" />
                        ) : (
                          <Heart className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#2D1810]">
                        <span className="font-medium">{activity.action}</span>{" "}
                        <span className="text-[#8E8E8E]">
                          {activity.campaign}
                        </span>
                      </p>
                      {activity.amount && (
                        <p className="text-sm font-semibold text-primary">
                          {activity.amount}
                        </p>
                      )}
                      <p className="text-xs text-[#8E8E8E] mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 border-2 border-[#E8E8E8] rounded-xl text-sm font-medium text-[#2D1810] hover:border-primary hover:text-primary transition-colors">
                View All Activity
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-primary to-orange-400 rounded-2xl p-6 shadow-sm mt-6 text-white">
              <Target className="w-10 h-10 mb-3" />
              <h3 className="text-xl font-bold mb-2">Start a Campaign</h3>
              <p className="text-sm text-white/90 mb-4">
                Have a cause you&apos;re passionate about? Create your own campaign
                today.
              </p>
              <button className="w-full bg-white text-primary font-semibold py-3 rounded-xl hover:bg-white/90 transition-colors">
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
